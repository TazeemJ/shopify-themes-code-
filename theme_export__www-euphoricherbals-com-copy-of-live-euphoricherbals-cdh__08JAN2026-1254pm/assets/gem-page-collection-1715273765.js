

    
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1708118708003').children('.module');
  $module.gfV3Product();
})( window.GemQuery || jQuery );
  
    
  
    (function(jQuery) {
    var $module = jQuery('#m-1708366001938').children('.module');
    $module.gfV3ProductPrice({
        displayCurrency: true
    });
})(window.GemQuery || jQuery);
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1733186367537').children('.module');
  var $product = $module.closest('[data-label="Product"]');
  var productCurrentId = "";
  var currentVariantId = "";
  if ($product.length > 0) {
    productCurrentId = $product.attr("id");
    currentVariantId = $product.find(".module").attr("data-current-variant");
    
    if (currentVariantId) {
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+currentVariantId;
      $module.find('a').attr("href",newHandle);
    }
  }
  var changeVariantFunction = function (variant) {
    if(variant&&variant.id){
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+variant.id;
      $module.find('a').attr("href",newHandle);
    }
  }
  if (window.GEMSTORE) {
    window.GEMSTORE.subscribe("product-" + productCurrentId + "-variant", changeVariantFunction);
  }
})( window.GemQuery || jQuery );
  
    (function( jQuery ){
  var $module = jQuery('#m-1708123081700').children('.module');
  $module.gfV3ProductCartButton({ onItemAdded: function(data) {}});
})( window.GemQuery || jQuery );
  
    (function(jQuery) {
  var $module = jQuery('#m-1709341799267').children('.module');
  var effect = $module.attr('data-effect');
  var magnify = $module.attr('data-zoom-level');
  var displayType = $module.attr('data-displaytype');
  $module.gfV3ProductImage({
    'effect': effect,
    'displayType': displayType,
    'magnify': magnify
  });
})(window.GemQuery || jQuery);
  
    
  
    
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1708122107426').children('.module');
  $module.gfV3Product();
})( window.GemQuery || jQuery );
  
    
  
    (function(jQuery) {
    var $module = jQuery('#m-1708366088958').children('.module');
    $module.gfV3ProductPrice({
        displayCurrency: true
    });
})(window.GemQuery || jQuery);
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1733186538896').children('.module');
  var $product = $module.closest('[data-label="Product"]');
  var productCurrentId = "";
  var currentVariantId = "";
  if ($product.length > 0) {
    productCurrentId = $product.attr("id");
    currentVariantId = $product.find(".module").attr("data-current-variant");
    
    if (currentVariantId) {
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+currentVariantId;
      $module.find('a').attr("href",newHandle);
    }
  }
  var changeVariantFunction = function (variant) {
    if(variant&&variant.id){
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+variant.id;
      $module.find('a').attr("href",newHandle);
    }
  }
  if (window.GEMSTORE) {
    window.GEMSTORE.subscribe("product-" + productCurrentId + "-variant", changeVariantFunction);
  }
})( window.GemQuery || jQuery );
  
    (function( jQuery ){
  var $module = jQuery('#m-1708123089291').children('.module');
  $module.gfV3ProductCartButton({ onItemAdded: function(data) {}});
})( window.GemQuery || jQuery );
  
    (function(jQuery) {
  var $module = jQuery('#m-1709341870100').children('.module');
  var effect = $module.attr('data-effect');
  var magnify = $module.attr('data-zoom-level');
  var displayType = $module.attr('data-displaytype');
  $module.gfV3ProductImage({
    'effect': effect,
    'displayType': displayType,
    'magnify': magnify
  });
})(window.GemQuery || jQuery);
  
    
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1708118707925').children('.module');
  $module.gfV3Product();
})( window.GemQuery || jQuery );
  
    
  
    (function(jQuery) {
    var $module = jQuery('#m-1708366088505').children('.module');
    $module.gfV3ProductPrice({
        displayCurrency: true
    });
})(window.GemQuery || jQuery);
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1733186542451').children('.module');
  var $product = $module.closest('[data-label="Product"]');
  var productCurrentId = "";
  var currentVariantId = "";
  if ($product.length > 0) {
    productCurrentId = $product.attr("id");
    currentVariantId = $product.find(".module").attr("data-current-variant");
    
    if (currentVariantId) {
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+currentVariantId;
      $module.find('a').attr("href",newHandle);
    }
  }
  var changeVariantFunction = function (variant) {
    if(variant&&variant.id){
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+variant.id;
      $module.find('a').attr("href",newHandle);
    }
  }
  if (window.GEMSTORE) {
    window.GEMSTORE.subscribe("product-" + productCurrentId + "-variant", changeVariantFunction);
  }
})( window.GemQuery || jQuery );
  
    (function( jQuery ){
  var $module = jQuery('#m-1708122892367').children('.module');
  $module.gfV3ProductCartButton({ onItemAdded: function(data) {}});
})( window.GemQuery || jQuery );
  
    (function(jQuery) {
  var $module = jQuery('#m-1709341884518').children('.module');
  var effect = $module.attr('data-effect');
  var magnify = $module.attr('data-zoom-level');
  var displayType = $module.attr('data-displaytype');
  $module.gfV3ProductImage({
    'effect': effect,
    'displayType': displayType,
    'magnify': magnify
  });
})(window.GemQuery || jQuery);
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1708115073597').children('.module');
  $module.gfV3Product();
})( window.GemQuery || jQuery );
  
    
  
    
  
    (function(jQuery) {
    var $module = jQuery('#m-1708366107446').children('.module');
    $module.gfV3ProductPrice({
        displayCurrency: true
    });
})(window.GemQuery || jQuery);
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1733186639731').children('.module');
  var $product = $module.closest('[data-label="Product"]');
  var productCurrentId = "";
  var currentVariantId = "";
  if ($product.length > 0) {
    productCurrentId = $product.attr("id");
    currentVariantId = $product.find(".module").attr("data-current-variant");
    
    if (currentVariantId) {
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+currentVariantId;
      $module.find('a').attr("href",newHandle);
    }
  }
  var changeVariantFunction = function (variant) {
    if(variant&&variant.id){
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+variant.id;
      $module.find('a').attr("href",newHandle);
    }
  }
  if (window.GEMSTORE) {
    window.GEMSTORE.subscribe("product-" + productCurrentId + "-variant", changeVariantFunction);
  }
})( window.GemQuery || jQuery );
  
    (function( jQuery ){
  var $module = jQuery('#m-1708122936362').children('.module');
  $module.gfV3ProductCartButton({ onItemAdded: function(data) {}});
})( window.GemQuery || jQuery );
  
    (function(jQuery) {
  var $module = jQuery('#m-1708365559198').children('.module');
  var effect = $module.attr('data-effect');
  var magnify = $module.attr('data-zoom-level');
  var displayType = $module.attr('data-displaytype');
  $module.gfV3ProductImage({
    'effect': effect,
    'displayType': displayType,
    'magnify': magnify
  });
})(window.GemQuery || jQuery);
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1708107449875').children('.module');
  $module.gfV3Product();
})( window.GemQuery || jQuery );
  
    
  
    
  
    (function(jQuery) {
    var $module = jQuery('#m-1708366130679').children('.module');
    $module.gfV3ProductPrice({
        displayCurrency: true
    });
})(window.GemQuery || jQuery);
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1733186626967').children('.module');
  var $product = $module.closest('[data-label="Product"]');
  var productCurrentId = "";
  var currentVariantId = "";
  if ($product.length > 0) {
    productCurrentId = $product.attr("id");
    currentVariantId = $product.find(".module").attr("data-current-variant");
    
    if (currentVariantId) {
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+currentVariantId;
      $module.find('a').attr("href",newHandle);
    }
  }
  var changeVariantFunction = function (variant) {
    if(variant&&variant.id){
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+variant.id;
      $module.find('a').attr("href",newHandle);
    }
  }
  if (window.GEMSTORE) {
    window.GEMSTORE.subscribe("product-" + productCurrentId + "-variant", changeVariantFunction);
  }
})( window.GemQuery || jQuery );
  
    (function( jQuery ){
  var $module = jQuery('#m-1708122653381').children('.module');
  $module.gfV3ProductCartButton({ onItemAdded: function(data) {}});
})( window.GemQuery || jQuery );
  
    (function(jQuery) {
  var $module = jQuery('#m-1708365543163').children('.module');
  var effect = $module.attr('data-effect');
  var magnify = $module.attr('data-zoom-level');
  var displayType = $module.attr('data-displaytype');
  $module.gfV3ProductImage({
    'effect': effect,
    'displayType': displayType,
    'magnify': magnify
  });
})(window.GemQuery || jQuery);
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1715272994811').children('.module');
  $module.gfV3Product();
})( window.GemQuery || jQuery );
  
    
  
    (function(jQuery) {
    var $module = jQuery('#m-1715272994849').children('.module');
    $module.gfV3ProductPrice({
        displayCurrency: true
    });
})(window.GemQuery || jQuery);
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1733186638766').children('.module');
  var $product = $module.closest('[data-label="Product"]');
  var productCurrentId = "";
  var currentVariantId = "";
  if ($product.length > 0) {
    productCurrentId = $product.attr("id");
    currentVariantId = $product.find(".module").attr("data-current-variant");
    
    if (currentVariantId) {
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+currentVariantId;
      $module.find('a').attr("href",newHandle);
    }
  }
  var changeVariantFunction = function (variant) {
    if(variant&&variant.id){
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+variant.id;
      $module.find('a').attr("href",newHandle);
    }
  }
  if (window.GEMSTORE) {
    window.GEMSTORE.subscribe("product-" + productCurrentId + "-variant", changeVariantFunction);
  }
})( window.GemQuery || jQuery );
  
    (function( jQuery ){
  var $module = jQuery('#m-1715273348991').children('.module');
  $module.gfV3ProductCartButton({ onItemAdded: function(data) {}});
})( window.GemQuery || jQuery );
  
    (function(jQuery) {
  var $module = jQuery('#m-1715272994833').children('.module');
  var effect = $module.attr('data-effect');
  var magnify = $module.attr('data-zoom-level');
  var displayType = $module.attr('data-displaytype');
  $module.gfV3ProductImage({
    'effect': effect,
    'displayType': displayType,
    'magnify': magnify
  });
})(window.GemQuery || jQuery);
  
    
  
    
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1715272994915').children('.module');
  $module.gfV3Product();
})( window.GemQuery || jQuery );
  
    
  
    (function(jQuery) {
    var $module = jQuery('#m-1715272994931').children('.module');
    $module.gfV3ProductPrice({
        displayCurrency: true
    });
})(window.GemQuery || jQuery);
  
    
  
    (function( jQuery ){
  var $module = jQuery('#m-1733186655820').children('.module');
  var $product = $module.closest('[data-label="Product"]');
  var productCurrentId = "";
  var currentVariantId = "";
  if ($product.length > 0) {
    productCurrentId = $product.attr("id");
    currentVariantId = $product.find(".module").attr("data-current-variant");
    
    if (currentVariantId) {
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+currentVariantId;
      $module.find('a').attr("href",newHandle);
    }
  }
  var changeVariantFunction = function (variant) {
    if(variant&&variant.id){
      var productHandle = $module.attr("data-phandle");
      var newHandle = "/products/"+productHandle+"?variant="+variant.id;
      $module.find('a').attr("href",newHandle);
    }
  }
  if (window.GEMSTORE) {
    window.GEMSTORE.subscribe("product-" + productCurrentId + "-variant", changeVariantFunction);
  }
})( window.GemQuery || jQuery );
  
    (function( jQuery ){
  var $module = jQuery('#m-1715272994784').children('.module');
  $module.gfV3ProductCartButton({ onItemAdded: function(data) {}});
})( window.GemQuery || jQuery );
  
    (function(jQuery) {
  var $module = jQuery('#m-1715272994832').children('.module');
  var effect = $module.attr('data-effect');
  var magnify = $module.attr('data-zoom-level');
  var displayType = $module.attr('data-displaytype');
  $module.gfV3ProductImage({
    'effect': effect,
    'displayType': displayType,
    'magnify': magnify
  });
})(window.GemQuery || jQuery);
  
    
  
    
  
    
  
    
  
    
  
    
  
  