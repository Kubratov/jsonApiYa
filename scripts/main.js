$(document).ready(function() {
    if (localStorage.getItem('darkMode') === 'true') $('body').addClass('dark-mode');

    updateJsonPreview();
    toggleStart();
    toggleType();
    toggleCategory();
    formVisibleToggle();

    $('.area-unit').each(function() {
        $(this).hide();
    });

    $('#url-output').hide();
    $('#json-output').hide();
    $('#submit-button').hide();
    $('#form-submit-button').hide()
    $('#fill-random-div').hide();
    $('#offer-form').hide();
    $('#open-offer-button').hide();
    $('#offer-list-select').hide();
    $('#offer-list-button').hide();
});