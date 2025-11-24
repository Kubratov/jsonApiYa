function removeEmpty(obj) {
    for (let key in obj) {
        if (obj[key] === "" || obj[key] === null || obj[key] === undefined) {
            delete obj[key];
        } else if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
            removeEmpty(obj[key]);
        }
    }
}

function updateJsonPreview() {
    data = {
        'data': {
            'type': 'offers',
            'attributes': {}
        }
    }

    Object.keys(fields).forEach(function(fieldId) {
        let value = $('#' + fieldId).val();
        if (fields[fieldId]['visible'] === true &&  value !== null && value !== '') {
            setByPath(data, fields[fieldId]['path'], value);
        }
    });
    
    $('#json-output').val(JSON.stringify(data, null, 2));
}

function fillRandomData() {
    let value;

    Object.keys(fields).forEach(function(field) {
        let info = fields[field];
        if (info['visible'] === true) {
            if (info['random'] !== false && info['random'] !== null && info['random'] !== undefined) {
                if (info['randomType'] === 'array') {
                    value = getRandomItem(info['random']);
                } else {
                    value = getRandomInt(info['random'][0], info['random'][1]);
                }
                $('#' + field).val(value);
            }
        }
    });

    updateJsonPreview();
}

function showNode(tag) {
    $(tag).each(function() {
        if ($(this).children().eq(0).find('.required').length) {
            $(this).children().eq(0).find('.required').show();
            $(this).children().eq(1).prop('required', true);
            fields[$(this).children().eq(1).attr('id')]['visible'] = true;
        }

        $(this).show();
    });

    $('.area-unit').each(function() {
        $(this).hide();
    });
}

function hideNode(tag) {
    $(tag).each(function() {
        if ($(this).children().eq(0).find('.required').length) {
            $(this).children().eq(0).find('.required').hide();
            $(this).children().eq(1).prop('required', false);
            fields[$(this).children().eq(1).attr('id')]['visible'] = false;
        }

        $(this).hide();
    });
}

function toggleStart() {
    hideNode('.garage');
    hideNode('.lot');
    hideNode('.room');
}

function toggleType() {
    const newType = $('#type').val();

    if (newType == 'продажа') {
        hideNode('.rent');
    } else {
        showNode('.rent');
    }

    type = newType;
}

function showSection(section) {
    $('#' + section).show();
}

function hideSection(section) {
    $('#' + section).hide();
}

function toggleCategory() {
    const newCategory = $('#category').val();
    const buildingSection = 'building-description-section';
    const livingSpaceSection = 'living-space-description-section';

    if (category !== newCategory) {
        if (category === 'гараж') {
            showSection(livingSpaceSection)
            hideNode('.garage');    
            showNode('.not-garage');
        } else if (category === 'участок') {
            showSection(buildingSection);
            showSection(livingSpaceSection);
            hideNode('.lot');    
            showNode('.not-lot');
        } else if (category === 'дом с участком') {
            hideNode('.lot');
        } else if (category === 'комната') {
            hideNode('.room');    
        }
    }

    if (newCategory === 'гараж') {
        hideSection(livingSpaceSection);
        showNode('.garage');
        hideNode('.not-garage');
    } else if (newCategory === 'участок') {
        hideSection(buildingSection);
        hideSection(livingSpaceSection);
        showNode('.lot');    
        hideNode('.not-lot');
    } else if (newCategory === 'дом с участком') {
        showNode('.lot');    
    } else if (newCategory === 'комната') {
        showNode('.room');    
    }

    category = newCategory
}

function toggleRegion() {
    let region = $('#region').val();
    
    if (region === 'г. Москва' || region === 'г. Санкт-Петербург' || region === 'г. Севастополь') {
        $('#locality-name').val(region);
        $('#locality-name').prop('disabled', true);
        $('#sub-locality-name').prop('disabled', true);
    } else {
        $('#locality-name').val('');
        $('#locality-name').prop('disabled', false);
        $('#sub-locality-name').prop('disabled', false);
    }

    if (region === 'г. Москва' || region === 'Московская область') {
        $('#direction').closest(div).show();
        $('#distance').closest(div).show();
    } else {
        $('#direction').closest(div).hide();
        $('#distance').closest(div).hide();
        $('#direction').closest(div).val('');
        $('#distance').closest(div).val('');
    }
}

function toggledistrict() {
    let region = $('#region').val();

    if (region === 'г. Москва' || region === 'г. Санкт-Петербург' || region === 'г. Севастополь') {
        $('#sub-locality-name').val($('#district').val());
        $('#sub-locality-name').prop('disabled', true);
    }
}

function formVisibleToggle() {
    if (mode === 'create' || mode === 'edit') {
        $('#offer-form').show();
    } else if (mode === 'delete') {
        $('#offer-form').hide();
    }
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fillOfferList(response) {
    if (!response.data || !Array.isArray(response.data)) {
        alert('Список предложений пуст.');
        return;
    }

    response.data.forEach(offer => {
        $('#offer-list').append(`<option value=${offer.id}>ID: ${offer.id}, Тип: ${offer.attributes.type}</option>`);
    });
}

function clearForm() {
    let value;
    Object.keys(fields).forEach(function(field) {
        $('#' + field).val(fields[field]['default']);
    });
}

function fillForm(response) {
    response = response.data[0];

    method = 'PATCH';
    $('#url-output').val('PATCH /offers/' + internalId);
    $('#fill-random-div').show();
    $('#json-output').show();
    $('#submit-button').hide();
    $('#form-submit-button').show();
    $('#offer-form').show();
    $('#internal-div').show();

    Object.keys(fields).forEach(function(field) {
        let path = fields[field]['path'].replace("data.", "");
        $('#' + field).val(getByPath(response, path))
    })

    updateJsonPreview();
}