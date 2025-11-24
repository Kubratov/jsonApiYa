<?php

function addOfferToFeedPlus($data, $ns, $xml, $newOffer) {
    foreach ($data as $key => $value) {
        if (empty($value)) {
            continue;
        }

        if (is_array($value)) {
            $child = $xml->createElement($key);
            addOfferToFeedPlus($value, $ns, $xml, $child);
            $newOffer->appendChild($child);
            continue;
        }

        $child = $xml->createElement($key, htmlspecialchars($value));
        $newOffer->appendChild($child);
    }

    return $newOffer;
}

function addOfferToFeed($data) {
    $xml = new DOMDocument();
    $xml->load('feed/feed.xml');

    $ns = "http://webmaster.yandex.ru/schemas/feed/realty/2010-06";

    $xpath = new DOMXPath($xml);
    $xpath->registerNamespace("y", $ns);
    $root = $xpath->query("//y:realty-feed")->item(0);

    $newOffer = $xml->createElementNS($ns, "offer");
    $newOffer->setAttribute("internal-id", rand(1000, 999999));

    $newOffer = addOfferToFeedPlus($data, $ns, $xml, $newOffer);
    $root->appendChild($newOffer);

    $response = [
        'data' => [
            'type' => 'offers',
            'id' => $newOffer->getAttribute('internal-id'),
            'attributes' => $data
        ]
    ];

    $xml->save('feed/feed.xml');


    return $response;
}

function deleteOfferFromFeed($internalId) {
    $xml = new DOMDocument();
    $xml->load('feed/feed.xml');

    $ns = "http://webmaster.yandex.ru/schemas/feed/realty/2010-06";

    $xpath = new DOMXPath($xml);
    $xpath->registerNamespace("y", $ns);

    $offer = $xpath->query("//y:offer[@internal-id='$internalId']")->item(0);

    if (!$offer) {
        return false;
    }
    $offer->parentNode->removeChild($offer);
    $xml->save('feed/feed.xml');

    return true;
}

function updateOfferInFeedPlus($newData, $ns, $xml, $offer) {
    foreach ($offer->childNodes as $child) {
        if ($child->nodeType === XML_ELEMENT_NODE) {
            if (isset($newData[$child->nodeName]) && is_array($newData[$child->nodeName])) {
                updateOfferInFeedPlus($newData[$child->nodeName], $ns, $xml, $child);
            } elseif (!is_array($newData[$child->nodeName])) {
                $child->nodeValue = $newData[$child->nodeName];
            } else {
                $offer->removeChild($child);
            }
        }
    }
}

function updateOfferInFeed($internalId, $newData) {
    $xml = new DOMDocument();
    $xml->load('feed/feed.xml');

    $ns = "http://webmaster.yandex.ru/schemas/feed/realty/2010-06";

    $xpath = new DOMXPath($xml);
    $xpath->registerNamespace("y", $ns);

    $offer = $xpath->query("//y:offer[@internal-id='$internalId']")->item(0);
    
    if (!$offer) {
        return false;
    }

    $response = [
        'data' => [
            'type' => 'offers',
            'id' => $internalId,
            'attributes' => $newData
        ]
    ];

    foreach ($offer->childNodes as $child) {
        if ($child->nodeType === XML_ELEMENT_NODE) {
            if (!isset($newData[$child->nodeName])) {
                unset($newData[$child->nodeName]);
                continue;
            }
            if (is_array($newData[$child->nodeName])) {
                updateOfferInFeedPlus($newData[$child->nodeName], $ns, $xml, $child);
            } elseif (!is_array($newData[$child->nodeName])) {
                $child->nodeValue = $newData[$child->nodeName];
            }

        }
    }

    $child = $xml->createElement('aka', htmlspecialchars('aka'));
    $offer->appendChild($child);

    foreach ($newData as $key => $value) {
        if (empty($value)) {
            continue;
        }

        if (is_array($value)) {
            $child = $xml->createElement($key);
            addOfferToFeedPlus($value, $ns, $xml, $child);
            $offer->appendChild($child);
            continue;
        }
        
        $child = $xml->createElement($key, htmlspecialchars($value));
        $offer->appendChild($child);
    }

    $xml->save('feed/feed.xml');

    return $response;
}

function getOfferFromFeed($internalId) {
    $xml = new DOMDocument();
    $xml->load('feed/feed.xml');

    $ns = "http://webmaster.yandex.ru/schemas/feed/realty/2010-06";

    $xpath = new DOMXPath($xml);
    $xpath->registerNamespace("y", $ns);

    $response = [
        'data' => null
    ];

    $offer = $xpath->query("//y:offer[@internal-id='$internalId']")->item(0);

    if ($offer === null) {
        return $response;
    }
    
    $response['data'] = [];
    $response['data'][0]['type'] = "offers";
    $response['data'][0]['id'] = $internalId;

    $response['data'][0]['attributes'] = readOffer($offer);

    return $response;
}

function getOffersFromFeed() {
    $xml = new DOMDocument();
    $xml->load('feed/feed.xml');

    $ns = "http://webmaster.yandex.ru/schemas/feed/realty/2010-06";

    $xpath = new DOMXPath($xml);
    $xpath->registerNamespace("y", $ns);

    $offers = $xpath->query("//y:offer");

    if ($offers->length === 0) {
        return [
            'data' => []
        ];
    }

    $response = [
        'data' => []
    ];

    foreach ($offers as $key => $offer) {
        $response['data'][$key]['type'] = "offers";
        $response['data'][$key]['id'] = $offer->getAttribute('internal-id');
        $response['data'][$key]['attributes'] = readOffer($offer);
    }

    return $response;
}

function readOffer($node) {
    $data = [];

    foreach ($node->childNodes as $child) {
        if ($child->nodeType === XML_ELEMENT_NODE) {
            $data[$child->nodeName] = readNode($child);
        }
    }

    return $data;
}

function readNode($node) {
    $data = [];

    foreach ($node->childNodes as $child) {
        if ($child->nodeType === XML_ELEMENT_NODE) {
            $data[$child->nodeName] = readNode($child);
        }
    }
    if (empty($data)) {
        return $node->nodeValue;
    }
    return $data;
}