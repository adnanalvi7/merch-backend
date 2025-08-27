/* eslint-disable no-invalid-this */
(function() {
  'use strict';
  const treeviewMenu = $('.app-menu');

  // Toggle Sidebar
  $('[data-toggle="sidebar"]').click(function(event) {
    event.preventDefault();
    $('.app').toggleClass('sidenav-toggled');
  });

  // Activate sidebar treeview toggle
  $('[data-toggle="treeview"]').click(function(event) {
    event.preventDefault();
    // eslint-disable-next-line no-invalid-this
    if (!$(this).parent().hasClass('is-expanded')) {
      treeviewMenu.find('[data-toggle="treeview"]').parent()
          .removeClass('is-expanded');
    }
    // eslint-disable-next-line no-invalid-this
    $(this).parent().toggleClass('is-expanded');
  });

  // Set initial active toggle
  $('[data-toggle="treeview."].is-expanded').parent()
      .toggleClass('is-expanded');

  // Activate bootstrip tooltips
  $('[data-toggle="tooltip"]').tooltip();

  // Login
  $('.login-form').submit(function(e) {
    $.ajax({
      url: 'admin/auth/login',
      method: 'POST',
      data: $('.login-form').serialize(),
      success: function(result) {
        if (result.status === 1) {
          window.location.href = '/admin/dashboard';
        }
      },
    });
    e.preventDefault();
  });

  $('.login-content [data-toggle="flip"]').click(function() {
    $('.login-box').toggleClass('flipped');
    return false;
  });
})();

