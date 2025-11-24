$('#toggle-dark').click(function() {
    $('body').toggleClass('dark-mode');
    localStorage.setItem('darkMode', $('body').hasClass('dark-mode'));
});

$('#type').on('change', toggleType);
$('#category').on('change', toggleCategory);
$('#region').on('change', toggleRegion);
$('#district').on('input', toggledistrict);

$('#offer-form input, #offer-form select, #offer-form textarea').on('input change', updateJsonPreview);

$('#fill-random').on('click', fillRandomData);

$('#add-form').on('click', function () {
    if (mode !== 'create') {
        mode = 'create';
        method = 'POST';

        $('#url-output').val('POST /offers');
        $('#offer-list').empty();;
        $('#url-output').show();
        $('#json-output').show();
        $('#submit-button').hide();
        $('#form-submit-button').show();
        $('#fill-random-div').show();
        $('#offer-list-select').hide();
        $('#open-offer-button').hide();
        $('#offer-form').show();
        $('#internal-div').hide();

        clearForm();
    }
});

$('#update-form').on('click', function () {
    if (mode !== 'edit') {
        mode = 'edit';
        method = 'GET';

        $('#url-output').val('GET /offers');
        $('#url-output').show();
        $('#json-output').hide();
        $('#submit-button').show();
        $('#form-submit-button').hide();
        $('#fill-random-div').hide();
        $('#offer-list-select').hide();
        $('#open-offer-button').hide();
        $('#offer-form').hide();
        $('#internal-div').hide();

        clearForm();
    }
});


$('#open-offer').on('click', function(e) {
    method = 'GET';
    internalId = $('#offer-list').val();
    $('#url-output').val('GET /offers/' + internalId);
    $('#submit-button').show();
    $('#form-submit-button').hide();
    $('#fill-random-div').hide();
    $('#json-output').hide();
    $('#offer-form').hide();
    $('#internal-div').hide();
});

$('#delete-offer').on('click', function(e) {
    method = 'DELETE';
    internalId = $('#offer-list').val();
    $('#url-output').val('DELETE /offers/' + internalId);
    $('#submit-button').show();
    $('#form-submit-button').hide();
    $('#fill-random-div').hide();
    $('#json-output').hide();
    $('#offer-form').hide();
    $('#internal-div').hide();
});

$('#offer-form').on('submit', function(e) {
    $('#send').click();
    e.preventDefault();
});

$('#send').on('click', function(e) {
    URL = 'node.php/offers';
    Data = null;
    ContentType = null;

    if (internalId !== undefined && internalId !== null) {
        URL += '/' + internalId;
    }

    if (method === 'POST' || method === 'PATCH') {
        Data = $('#json-output').val();
        ContentType = 'application/vnd.api+json';
    }

    $.ajax({
        url: URL,
        type: method,
        contentType: ContentType,
        headers: {
            'Accept': 'application/vnd.api+json'
        },
        data: Data,
        success: function(response) {
            if (method === 'GET') {
                if ($('#open-offer-button').is(':visible')) {
                    fillForm(response);
                } else {
                    if (!response.data || response.data.length === 0) {
                        alert('Список предложений пуст.');
                        return;
                    }
                    fillOfferList(response);

                    $('#offer-list-select').show();
                    $('#offer-list-button').show();
                    $('#open-offer-button').show();
                }
            }
            if (method === 'DELETE') {
                $('#offer-list').empty();
                $('#open-offer-button').hide();

                $('#url-output').val($);
                $('#json-output').hide();

                method = 'GET';
                internalId = null;
                $('#url-output').val('GET /offers');

                clearForm();
            }
        },
        error: function(xhr) {
            alert('Ошибка при отправке: ' + xhr.responseText);
            console.error(xhr);
        }
    });
});