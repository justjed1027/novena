(function ($) {
    'use strict';

    var form = $('.contact__form');
    var submitButton = form.find(':submit');
    var submitLabel = submitButton.val();

    function showMessage(message, alertClass) {
        var status = form.find('.contact__msg');

        status
            .removeClass('alert-warning alert-danger alert-success alert-info')
            .addClass(alertClass)
            .text(message)
            .show();

        status[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    form.submit(function (e) {
        e.preventDefault();

        var formElement = this;
        var formData = new FormData(formElement);
        var payload = {};

        var accessKey = formData.get('access_key');
        if (!accessKey) {
            showMessage('Form setup is incomplete. Add your Web3Forms access key before accepting submissions.', 'alert-warning');
            return;
        }

        formData.forEach(function (value, key) {
            payload[key] = value;
        });

        submitButton.prop('disabled', true);
        submitButton.val('Sending...');
        showMessage('Sending your message...', 'alert-info');

        fetch(form.attr('action'), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        })
            .then(function (response) {
                return response.json().then(function (data) {
                    if (!response.ok || data.success !== true) {
                        throw new Error(data.message || 'The form provider did not confirm delivery.');
                    }

                    return data;
                });
            })
            .then(function () {
                formElement.reset();
                showMessage('Thank you. Your message was submitted successfully.', 'alert-success');
            })
            .catch(function (error) {
                console.error('Web3Forms submission failed:', error);
                showMessage('We could not submit your message. Please check your connection and try again.', 'alert-danger');
            })
            .then(function () {
                submitButton.prop('disabled', false);
                submitButton.val(submitLabel);
            });
    });

})(jQuery);