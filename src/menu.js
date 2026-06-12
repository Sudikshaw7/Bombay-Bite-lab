(function() {
  var $container = $('#rm-container');
  if (!$container.length) return;

  var $cover = $container.find('div.rm-cover'),
      $middle = $container.find('div.rm-middle'),
      $right = $container.find('div.rm-right'),
      $open = $('#rmButtonOpen'),
      $close = $('#rmClose'),
      $details = $container.find('a.rm-viewdetails');

  $open.on('click', function(event) {
    openMenu();
    return false;
  });

  $close.on('click', function(event) {
    closeMenu();
    return false;
  });

  $details.on('click', function(event) {
    $container.removeClass('rm-in').children('div.rm-modal').remove();
    viewDetails($(this));
    return false;
  });

  function openMenu() {
    $container.addClass('rm-open');
  }

  function closeMenu() {
    $container.removeClass('rm-open rm-nodelay rm-in');
  }

  function viewDetails(recipe) {
    var title = recipe.text(),
        img = recipe.data('thumb'),
        description = recipe.parent().next().text(),
        url = recipe.attr('href');

    var $modal = $('<div class="rm-modal"><div class="rm-thumb" style="background-image: url(' + img + ')"></div><h5>' + title + '</h5><p>' + description + '</p><a href="' + url + '">View details</a><span class="rm-close-modal">x</span></div>');

    $modal.appendTo($container);

    var h = $modal.outerHeight(true);
    $modal.css('margin-top', -h / 2);

    setTimeout(function() {
      $container.addClass('rm-in rm-nodelay');
      $modal.find('span.rm-close-modal').on('click', function() {
        $container.removeClass('rm-in');
      });
    }, 0);
  }

})();
