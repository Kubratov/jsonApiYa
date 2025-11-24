<?php

require_once "parser.php";
require_once "addMethods.php";

header('Content-Type: application/vnd.api+json');

$input = file_get_contents('php://input');
$data = null;

$method = $_SERVER['REQUEST_METHOD'];

if ($input !== '') {
    if ($method === 'POST' || $method === 'PATCH') {
        $data = json_decode($input, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid JSON"]);
            exit;
        }

        $contentType = $_SERVER['CONTENT_TYPE'] ?? '';

        if (!validateJsonApiContentType($contentType)) {
            http_response_code(415);
            echo json_encode([
                "errors" => [[
                    "status" => "415",
                    "title"  => "Unsupported Media Type",
                    "detail" => "Content-Type должен быть application/vnd.api+json"
                ]]
            ], JSON_UNESCAPED_UNICODE);
            exit;
        }

        if (validateMessageBody($data, $method) === false) {
            http_response_code(406);
            echo json_encode([
                "errors" => [[
                    "status" => "406",
                    "title"  => "Bad Request",
                    "detail" => "В запросе не должно быть элементов верхнего уровня, помимо data и meta. Объект data является обязательным и не должен содержать элементов, помимо type, id и attributes. type, id должны быть строками. attributes должен быть объектом."
                ]]
            ], JSON_UNESCAPED_UNICODE);
            exit;
        }

    } else {
        http_response_code(400);
        echo json_encode(["error" => "Invalid request body for method $method"]);
        exit;
    }
}

$id = validateUrl($_SERVER['REQUEST_URI']);

if ($id === false) {
    http_response_code(400);
    echo json_encode([
        "errors" => [[
            "status" => "400",
            "title"  => "Bad Request",
            'detail' => "url должен соответствовать шаблону /offers или /offers/{id}"
        ]]
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method === 'GET') {
    if ($id !== null) {
        $response = getOfferFromFeed($id);
    } else {
        $response = getOffersFromFeed();
    }
    echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);    
    exit;
    if (empty($response['data'])) {
        if ($id === null) {
            echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
            exit;
        }
        http_response_code(404);
        echo json_encode([
            "errors" => [[
                "status" => "404",
                "title"  => "Not Found",
                "detail" => "Оффер с указанным ID не найден."
            ]]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
    http_response_code(200);
    echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
} elseif ($method === 'POST') {
    if ($id !== null) {
        http_response_code(406);
        echo json_encode([
            "errors" => [[
                "status" => "403",
                "title"  => "Forbidden",
                "detail" => "Для метода POST не должно быть указано ID в URL."
            ]]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
    $response = addOfferToFeed($data['data']['attributes']);

    http_response_code(201);
    echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
} elseif ($method === 'DELETE') {
    if ($id !== null) {
        $response = deleteOfferFromFeed($id);

        if (empty($response)) {
            http_response_code(404);
            echo json_encode([
                "errors" => [[
                    "status" => "404",
                    "title"  => "Not Found",
                    "detail" => "Оффер с указанным ID не найден."
                ]]
            ], JSON_UNESCAPED_UNICODE);
            exit;
        }

        http_response_code(204);
    } else {
        http_response_code(400);
        echo json_encode([
            "errors" => [[
                "status" => "400",
                "title"  => "Bad Request",
                "detail" => "Для метода DELETE необходимо указать ID в URL."
            ]]
        ], JSON_UNESCAPED_UNICODE);
    }
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
} elseif ($method === 'PATCH') {
    if ($id !== null) {
        $response = updateOfferInFeed($id, $data['data']['attributes']);

        if (empty($response)) {
            http_response_code(404);
            echo json_encode([
                "errors" => [[
                    "status" => "404",
                    "title"  => "Not Found",
                    "detail" => "Оффер с указанным ID не найден."
                ]]
            ], JSON_UNESCAPED_UNICODE);
            exit;
        }

        echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);exit;
    } else {
        http_response_code(406);
        echo json_encode([
            "errors" => [[
                "status" => "406",
                "title"  => "Bad Request",
                "detail" => "Для метода PATCH необходимо указать ID в URL."
            ]]
        ], JSON_UNESCAPED_UNICODE);
    }
} else {
    http_response_code(405);
    echo json_encode([
        "errors" => [[
            "status" => "405",
            "title"  => "Method Not Allowed",
            "detail" => "Метод не поддерживается. Поддерживаются только GET, POST, DELETE, PATCH."
        ]]
    ], JSON_UNESCAPED_UNICODE);
    exit;
}
