<?php

function validateJsonApiContentType(?string $contentType): bool
{
    if (!$contentType) {
        return false;
    }

    $parts = array_map('trim', explode(';', $contentType));
    $mediaType = strtolower(array_shift($parts));

    if ($mediaType !== 'application/vnd.api+json') {
        return false;
    }

    if (!empty(array_filter($parts))) {
        return false;
    }

    return true;
}

function validateUrl(?string $url) {
    $path = trim($url, '/');
    $parts = explode('/', $path);

    if (count($parts) > 3) {
        return false;
    }

    array_shift($parts);

    $resource = $parts[0] ?? null;
    $id       = $parts[1] ?? null;

    if ($resource !== 'offers') {
        return false;
    }

    return $id;
}

function validateMessageBody(array $data, string $method): bool {
    $allowedTopLevel = ['data', 'meta'];

    $topLevelKeys = array_keys($data);
    
    foreach ($topLevelKeys as $key) {
        if (!in_array($key, $allowedTopLevel)) {
            return false;
        }
    }

    $topLevelKeys = array_keys($data);
    
    if (!isset($data['data'])) {
        return false;
    }

    if ($method === 'POST') {
        $allowedTopLevel = ['type', 'attributes'];
    } elseif ($method === 'PATCH') {
        $allowedTopLevel = ['id', 'type', 'attributes'];

        if (!isset($data['data']['id'])) {
            return false;
        }
    }
    $allowedTopLevel = ['id', 'type', 'attributes'];
    $topLevelKeys = array_keys($data['data']);
    
    foreach ($topLevelKeys as $key) {
        if (!in_array($key, $allowedTopLevel)) {
            return false;
        }
    }

    if (!isset($data['data']['type']) || !isset($data['data']['attributes'])) {
        return false;
    }

    if (!isset($data['data']['type'])) {
        $error = "Поле 'type' обязательно.";
    } elseif (!is_string($data['data']['type'])) {
        return false;
    }

    if ($data['data']['type'] === 'offers') {
    } else {
        return false;
    }

    if (!is_array($data['data']['attributes'])) {
        return false;
    }

    return true;
}