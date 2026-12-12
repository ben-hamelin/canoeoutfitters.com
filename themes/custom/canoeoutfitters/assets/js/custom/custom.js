/**
 * @file
 * A JavaScript file for the theme.
 *
 * In order for this JavaScript to be loaded on pages, see the instructions in
 * the README.txt next to this file.
 */

// JavaScript should be made compatible with libraries other than jQuery by
// wrapping it with an "anonymous closure". See:
// - https://drupal.org/node/1446420
// - http://www.adequatelygood.com/2010/3/JavaScript-Module-Pattern-In-Depth
(function ($, Drupal, window, document, undefined) {


// To understand behaviors, see https://drupal.org/node/756722#behaviors
    Drupal.behaviors.my_custom_behavior = {
        attach: function(context, settings) {

            // Place your code here.

        }
    };


})(jQuery, Drupal, this, this.document);

// General Onready
jQuery(document).ready(function() {

    // SVG Fallbacks
    if (!Modernizr.svg) {
        jQuery("img.st-regis-canoe-outfitters-logo-altered").attr("src", "/themes/custom/canoeoutfitters/assets/i/logos/st-regis-canoe-outfitters-logo-altered.png");
        jQuery("img.st-regis-canoe-outfitters-logo-badge-altered").attr("src", "/themes/custom/canoeoutfitters/assets/i/logos/st-regis-canoe-outfitters-logo-badge-altered.png");
        jQuery("img.paddlesports-press-logo").attr("src", "/themes/custom/canoeoutfitters/assets/i/logos/paddlesports-press-logo.png");
    }

    // Header Scrolling
    var header = jQuery('header.site-header');
    var scrollState = 'top';

    jQuery(window).scroll(function(){
        var scrollPos = jQuery(window).scrollTop();
        if (scrollPos != 0) {
            if (scrollState === 'top') {
                scrollState = 'scrolled';
                header.addClass('scrolling');
                jQuery('nav#mainMenu').find(".over").find('.openChild').click();
            }
        }
        else if(scrollPos === 0) {
            if (scrollState === 'scrolled'){
                scrollState = 'top';
                header.removeClass('scrolling');
            }
        }
    });

    // Calculate header offset when window is resized
    jQuery(window).bind('resize', calculateHeaderOffset).resize();

});

// Calculate Header Offset (when fixed at 1200px)
function calculateHeaderOffset() {
    if(Modernizr.mq('(min-width: 1800px)') ) {
        jQuery('header.site-header').next().css("margin-top", "163px");
    }
    else if(Modernizr.mq('(min-width: 1600px)') ) {
        jQuery('header.site-header').next().css("margin-top", "145px");
    }
    else if(Modernizr.mq('(min-width: 1400px)') ) {
        jQuery('header.site-header').next().css("margin-top", "128px");
    }
    else if(Modernizr.mq('(min-width: 1200px)') ) {
        jQuery('header.site-header').next().css("margin-top", "110px");
    }
    else {
        jQuery('header.site-header').next().css("margin-top", "auto");
    }
}

// Subpage Sidebar Move/Bind
jQuery(window).bind('resize', function(){
    if(Modernizr.mq('(min-width: 1200px)') ) {
        jQuery('.content-sidebar').insertBefore('.content-main');
    }
    else {
        jQuery('.content-sidebar').insertAfter('.content-main');
    }
}).resize();

// Product Listings Toggle
jQuery("a.product-listing-extended-description-toggle").on("click", function(event) {
    if(jQuery(this).html() == '[VIEW MORE]'){
        jQuery(this).html('[VIEW LESS]');
    }
    else {
        jQuery(this).html('[VIEW MORE]');
    }
    jQuery(this).closest("div").find(".product-listing-extended-description").slideToggle(400);
});

// Additional Main Menu Toggle for Header Contact Information
jQuery('.mobileBtnWrapper a.mainMenuToggle').toggle(function() {
        jQuery(".header-tagline-contact-container").slideDown(200, 'easeInSine');
    },
    function() {
        jQuery(".header-tagline-contact-container").slideUp(200, 'easeOutSine');
    });

// Clean function to remove unwatned nodes from inside a DOM node (Support for inline-block grid layout)
var utils = {};
utils.clean = function(node) {
    var child, i, len = node.childNodes.length;
    if (len === 0) { return; }
    // iterate backwards, as we are removing unwanted nodes
    for (i = len; i > 0; i -= 1) {
        child = node.childNodes[i - 1];
        // comment node? or empty text node
        if (child.nodeType === 8 || (child.nodeType === 3 && !/\S/.test(child.nodeValue) )) {
            node.removeChild(child);
        }
        else {
            if (child.nodeType === 1) {
                utils.clean(child);
            }
        }
    }
};
// Add .inline-block-grid-parent class where needed
jQuery(".featured-promos-grid, .subpage-image-gallery, .product-categories-grid, .packages-container, .footer-newsletter-form form, #webform-client-form-1146, .paddlesports-press-products-grid").addClass("inline-block-grid-parent");
// Run divs with class .inline-block-grid-parent through clean function
jQuery(".inline-block-grid-parent").each( function(){
    utils.clean(this);
})