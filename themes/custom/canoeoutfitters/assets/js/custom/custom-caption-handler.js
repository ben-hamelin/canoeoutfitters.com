/**
 * Sets up the mobile behavior and resize rebinds. Stores selectors in the slider object
 **/
function bindCaptionChanges(sliderSelector, captionSelector){
	//var curSize = 'desktop';
	if(jQuery('.rsGCaption').length){
		var slider = jQuery(sliderSelector).data('royalSlider');
		var captionContainerSelector = '.' + jQuery(captionSelector).parent().attr('class').replace(/\s/g, '.');
		
		slider.sliderSelector = sliderSelector;
		slider.captionContainerSelector = captionContainerSelector;
		slider.captionSelector = captionSelector;
		slider.captionClasses = jQuery(captionSelector).attr('class');
		
		setupCaption(slider);
	}
}

/**
 * Unsets the events in case we're switching back and forth between mobile and desktop
 **/

function unbindCaptionChanges(sliderSelector){
	
	if(jQuery('.rsGCaption').length){
		var slider = jQuery(sliderSelector).data('royalSlider');
		slider.ev.off('rsBeforeMove', adw_rs_before_move);
		slider.ev.off('rsAfterSlideChange', adw_rs_after_move);
		slider.st.block.fadeEffect = true;
	}
	
}
 
/**
 * functions to bind/unbind the caption slider changes
 **/
function setupCaption(slider){
	jQuery(slider.sliderSelector).attr('prev-slide', slider.currSlideId)

	slider.st.block.fadeEffect = false;

	// Bind to the pre slide event
	slider.ev.on('rsBeforeMove', adw_rs_before_move);
	
	slider.ev.on('rsAfterSlideChange', adw_rs_after_move);
}

function adw_rs_before_move(event, slideTarget, userAction ) {
	var slider = event.target,
	    curSlide = jQuery(slider.sliderSelector).attr('prev-slide'),
	    $captionContainer = jQuery(slider.captionContainerSelector),
			$captionContainerParent = $captionContainer.parent()
	
	//if (typeof console.log == "function")console.log($captionContainer)
	//if (typeof console.log == "function")console.log($captionContainerParent)
	
	/***** deal with the slide number storage - finds current slide, stores next slide *****/
	//deal with next/prev target
	if (Number(slideTarget) !== slideTarget || slideTarget % 1 !== 0){
		if (slideTarget == 'next') slideTarget = (slider.currSlideId + 1) % slider.numSlides;
		else if (slideTarget == 'prev'){
			slideTarget = slider.currSlideId != 0 ? slider.currSlideId - 1 : slider.numSlides - 1;
		}
	}
	//or a target that is out of range
	else if (slideTarget < 0) slideTarget = slider.numSlides - 1;
	else if (slideTarget >= slider.numSlides) slideTarget = 0;
	
	//set curSlide here
	jQuery(slider.sliderSelector).attr('prev-slide', slideTarget)
	
	//if curSlide == slideTarget this is a wraparound and has already been taken care of
	if (curSlide == slideTarget) {
		return false;
	}
	// If both slides are empty break out
	if (slider.slides[curSlide].caption == '' && slider.slides[slideTarget].caption == '') {
		return false;
	}

	// Reset the opacity of the slide being replaced - makes it able to be faded in next time...
	jQuery(slider.slides[slider.currSlideId].caption[0]).css('opacity', '');


	/***** begin dealing with the height *****/
	// Force the caption container min height to be the same as the current elements
	$captionContainerParent.css('height', $captionContainer.height());
	
/* */

	jQuery('.temporary.placeholder').remove();

	if (slider.slides[curSlide].caption != ''){
		$captionContainerParent.append('<div class="' + slider.captionClasses + ' temporary placeholder" style="border-top:none;width:' + jQuery('.rsGCaption').width() + 'px;"><div style="opacity:0">' + jQuery(slider.slides[slideTarget].caption[0]).html() + '</div></div>')
	}
	//need to start with no border or margin if there is no slider
	else{
		$captionContainer.append('<div class="' + slider.captionClasses + ' temporary placeholder" style="width:100%;top:0;"></div>')
	}
	
	$captionContainerParent.animate({'height' : jQuery('.temporary.placeholder').outerHeight()+11}, 200, "easeOutSine");
}

/**
 * After slide move - fades out and cleans up any placeholders
 **/
function adw_rs_after_move(event){
  afterMoveCleanup(event.target);
}

function afterMoveCleanup(slider){
	//update the slidetarget just in case
	jQuery(slider.sliderSelector).attr('prev-slide', slider.currSlideId);
	
	// triggers after slide change
	jQuery('.rsGCaption .featured-slider-caption').animate({opacity : 1}, 400, "easeOutSine", function(){
		jQuery(slider.captionSelector + '.placeholder').remove();
		jQuery(slider.captionContainerSelector).parent().css('height', '');
		
	});
}