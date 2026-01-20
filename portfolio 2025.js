(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.currentSoundStreamInMovieclip;
	this.actionFrames = [];
	this.soundStreamDuration = new Map();
	this.streamSoundSymbolsList = [];

	this.gotoAndPlayForStreamSoundSync = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.gotoAndPlay = function(positionOrLabel){
		this.clearAllSoundStreams();
		this.startStreamSoundsForTargetedFrame(positionOrLabel);
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		this.clearAllSoundStreams();
		this.startStreamSoundsForTargetedFrame(this.currentFrame);
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
		this.clearAllSoundStreams();
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
		this.clearAllSoundStreams();
	}
	this.startStreamSoundsForTargetedFrame = function(targetFrame){
		for(var index=0; index<this.streamSoundSymbolsList.length; index++){
			if(index <= targetFrame && this.streamSoundSymbolsList[index] != undefined){
				for(var i=0; i<this.streamSoundSymbolsList[index].length; i++){
					var sound = this.streamSoundSymbolsList[index][i];
					if(sound.endFrame > targetFrame){
						var targetPosition = Math.abs((((targetFrame - sound.startFrame)/lib.properties.fps) * 1000));
						var instance = playSound(sound.id);
						var remainingLoop = 0;
						if(sound.offset){
							targetPosition = targetPosition + sound.offset;
						}
						else if(sound.loop > 1){
							var loop = targetPosition /instance.duration;
							remainingLoop = Math.floor(sound.loop - loop);
							if(targetPosition == 0){ remainingLoop -= 1; }
							targetPosition = targetPosition % instance.duration;
						}
						instance.loop = remainingLoop;
						instance.position = Math.round(targetPosition);
						this.InsertIntoSoundStreamData(instance, sound.startFrame, sound.endFrame, sound.loop , sound.offset);
					}
				}
			}
		}
	}
	this.InsertIntoSoundStreamData = function(soundInstance, startIndex, endIndex, loopValue, offsetValue){ 
 		this.soundStreamDuration.set({instance:soundInstance}, {start: startIndex, end:endIndex, loop:loopValue, offset:offsetValue});
	}
	this.clearAllSoundStreams = function(){
		var keys = this.soundStreamDuration.keys();
		for(var i = 0;i<this.soundStreamDuration.size; i++){
			var key = keys.next().value;
			key.instance.stop();
		}
 		this.soundStreamDuration.clear();
		this.currentSoundStreamInMovieclip = undefined;
	}
	this.stopSoundStreams = function(currentFrame){
		if(this.soundStreamDuration.size > 0){
			var keys = this.soundStreamDuration.keys();
			for(var i = 0; i< this.soundStreamDuration.size ; i++){
				var key = keys.next().value; 
				var value = this.soundStreamDuration.get(key);
				if((value.end) == currentFrame){
					key.instance.stop();
					if(this.currentSoundStreamInMovieclip == key) { this.currentSoundStreamInMovieclip = undefined; }
					this.soundStreamDuration.delete(key);
				}
			}
		}
	}

	this.computeCurrentSoundStreamInstance = function(currentFrame){
		if(this.currentSoundStreamInMovieclip == undefined){
			if(this.soundStreamDuration.size > 0){
				var keys = this.soundStreamDuration.keys();
				var maxDuration = 0;
				for(var i=0;i<this.soundStreamDuration.size;i++){
					var key = keys.next().value;
					var value = this.soundStreamDuration.get(key);
					if(value.end > maxDuration){
						maxDuration = value.end;
						this.currentSoundStreamInMovieclip = key;
					}
				}
			}
		}
	}
	this.getDesiredFrame = function(currentFrame, calculatedDesiredFrame){
		for(var frameIndex in this.actionFrames){
			if((frameIndex > currentFrame) && (frameIndex < calculatedDesiredFrame)){
				return frameIndex;
			}
		}
		return calculatedDesiredFrame;
	}

	this.syncStreamSounds = function(){
		this.stopSoundStreams(this.currentFrame);
		this.computeCurrentSoundStreamInstance(this.currentFrame);
		if(this.currentSoundStreamInMovieclip != undefined){
			var soundInstance = this.currentSoundStreamInMovieclip.instance;
			if(soundInstance.position != 0){
				var soundValue = this.soundStreamDuration.get(this.currentSoundStreamInMovieclip);
				var soundPosition = (soundValue.offset?(soundInstance.position - soundValue.offset): soundInstance.position);
				var calculatedDesiredFrame = (soundValue.start)+((soundPosition/1000) * lib.properties.fps);
				if(soundValue.loop > 1){
					calculatedDesiredFrame +=(((((soundValue.loop - soundInstance.loop -1)*soundInstance.duration)) / 1000) * lib.properties.fps);
				}
				calculatedDesiredFrame = Math.floor(calculatedDesiredFrame);
				var deltaFrame = calculatedDesiredFrame - this.currentFrame;
				if(deltaFrame >= 2){
					this.gotoAndPlayForStreamSoundSync(this.getDesiredFrame(this.currentFrame,calculatedDesiredFrame));
				}
			}
		}
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.Bitmap10 = function() {
	this.initialize(img.Bitmap10);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,960,936);


(lib.Bitmap12 = function() {
	this.initialize(img.Bitmap12);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,960,960);


(lib.Bitmap13 = function() {
	this.initialize(img.Bitmap13);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1000,1000);


(lib.Bitmap9 = function() {
	this.initialize(img.Bitmap9);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,960,936);


(lib.OrangeWhiteGradientCreativePortfolioPresentation2 = function() {
	this.initialize(img.OrangeWhiteGradientCreativePortfolioPresentation2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.OrangeWhiteGradientCreativePortfolioPresentation1 = function() {
	this.initialize(img.OrangeWhiteGradientCreativePortfolioPresentation1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.OrangeWhiteGradientCreativePortfolioPresentation6 = function() {
	this.initialize(img.OrangeWhiteGradientCreativePortfolioPresentation6);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.OrangeWhiteGradientCreativePortfolioPresentation5 = function() {
	this.initialize(img.OrangeWhiteGradientCreativePortfolioPresentation5);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.Screenshot20260119061036 = function() {
	this.initialize(img.Screenshot20260119061036);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1153,660);


(lib.Screenshot20260119061050 = function() {
	this.initialize(img.Screenshot20260119061050);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1172,657);


(lib.Screenshot20260119061124 = function() {
	this.initialize(img.Screenshot20260119061124);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1180,666);


(lib.Screenshot20260119061153 = function() {
	this.initialize(img.Screenshot20260119061153);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1178,661);


(lib.Screenshot20260119061311 = function() {
	this.initialize(img.Screenshot20260119061311);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1170,652);


(lib.Screenshot20260119061255 = function() {
	this.initialize(img.Screenshot20260119061255);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1182,667);


(lib.Screenshot20260119061001 = function() {
	this.initialize(img.Screenshot20260119061001);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1170,658);


(lib.OrangeWhiteGradientCreativePortfolioPresentation7 = function() {
	this.initialize(img.OrangeWhiteGradientCreativePortfolioPresentation7);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.OrangeWhiteGradientCreativePortfolioPresentation = function() {
	this.initialize(img.OrangeWhiteGradientCreativePortfolioPresentation);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.Bitmap11 = function() {
	this.initialize(img.Bitmap11);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,960,938);


(lib.OrangeWhiteGradientCreativePortfolioPresentation3 = function() {
	this.initialize(img.OrangeWhiteGradientCreativePortfolioPresentation3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.Screenshot20260119061203 = function() {
	this.initialize(img.Screenshot20260119061203);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1177,654);


(lib.OrangeWhiteGradientCreativePortfolioPresentation4 = function() {
	this.initialize(img.OrangeWhiteGradientCreativePortfolioPresentation4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.Screenshot20260119061138 = function() {
	this.initialize(img.Screenshot20260119061138);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1175,657);


(lib.Symbol2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.OrangeWhiteGradientCreativePortfolioPresentation();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.Symbol1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2
	this.text = new cjs.Text("Next", "43px 'World-of-spell'", "#FFFFFF");
	this.text.lineHeight = 43;
	this.text.lineWidth = 100;
	this.text.parent = this;
	this.text.setTransform(89.35,46.6);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("ADHgCIiAhWADHgCIh0BbAjGgCIGNAA");
	this.shape.setTransform(211.275,66.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#FFFFFF").ss(5,1,1).p("ADHgCIh0BbADHgCIiAhWAjGgCIGNAA");
	this.shape_1.setTransform(211.275,66.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("ACygCIhoBRACygCIhzhMAixgCIFjAA");
	this.shape_2.setTransform(205.4,63.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text,p:{x:89.35,y:46.6,font:"43px 'World-of-spell'",color:"#FFFFFF",lineHeight:43.25,scaleY:1,lineWidth:100}}]}).to({state:[{t:this.shape_1},{t:this.text,p:{x:85.3,y:46.45,font:"40px 'World-of-spell'",color:"#FFFF99",lineHeight:40.4,scaleY:1,lineWidth:100}}]},1).to({state:[{t:this.shape_2},{t:this.text,p:{x:101.3,y:49.45,font:"33px 'World-of-spell'",color:"#FFFF99",lineHeight:33.7,scaleY:1.0004,lineWidth:89}}]},1).wait(1));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF6600").s().p("Ar8FdQhqgLhEhLQjwjfDQkZQBZhZCEgSIXZAAQByAHBRAzQDxDujiFBQhJBPiJABg");
	this.shape_3.setTransform(157.1091,63.825);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF3333").s().p("Ar8FdQhqgLhEhLQjwjfDQkZQBZhZCEgSIXZAAQByAHBRAzQDxDujiFBQhJBPiJABg");
	this.shape_4.setTransform(157.1091,63.825);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF3333").s().p("Ap1EgQhXgJg5g+QjFi4CrjoQBKhIBsgQITRAAQBeAGBDAqQDHDEi7EJQg8BAhxACg");
	this.shape_5.setTransform(157.1259,63.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3}]}).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(50.4,28.9,213.49999999999997,152.1);


(lib.portfoliofont = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// slide_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#73D0A4").ss(2.5,1,1).p("AAJGiIgusFIgZi9IBFg9IBFQBQg6CPhdArIAAhDIBUh5IAEA6QAOAFhXA3AgZpMIBDPw");
	this.shape.setTransform(244.85,444.1125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#73D0A4").s().p("Eg9mAq7IAVgCQgMAGgFAAQgEAAAAgEgEhoKAq6IENlLMgDJgzIIj+AtQh0mdAhnhQA3iuBEhEQBEhFALgHIBzg/IC8hmQg4AqgwAtIgaAZIgYAaQh+CLg4CuQggHhBzGdID+gtMADKAzIIkOFnIHJAAQjJAGjKAAQhvAAhwgCgEhNUAo1QgDgFgHjLIgChUIgIkOQgQoqAGmEQACiFA2hzQBnjbEliXQEjiVCwgIQiCAnioBWQk6CihgDwQgoBlgCBzQgFGEAPIqIAIEOIAEB0QAGCsACAEQAaCJBRAdIAOAAIi8AAIgCAAQhLAAgZiGgEgrEAq2IBI8sQADhhgeg/IBrhqQBfBCgFCoIhadMgEg3hAq2MAAAgtLICphpMAAAAu0gEgcfAqoIgmhhQgJgjA2gwIE6kxMABBgoVICqg0MgBBAopIk7ExQg2AwAKAjIApCBgEgGQAqiQgei4gJjZQgyy7AdzPQBUgPBWgMQgdTMAyS5QAJDZALDYgEAvlgJMICpgoMAAAA0PICKACIkzACgEAXhAqCIgulzMAAAggsQgDgbBMg3QGXkRFihSQA4gMAygDQlHBalzD4QhMA3AEAbMAAAAgsIAqGTgEBYDAp4QgSgLgRgUQgqg8gJheIgBgRIgJidIgxt/Qgbn4AKmlQAJmmAMl+QAMkPAQkOQABhgBvhYIAVgQQDXisFVhcIAggIQA5gMA2gHIAOgCQlMBcjUCpIgUAQQhvBYgBBgQgREOgLEPQgMF+gKGmQgKGlAcH4IAxN/IAICdIACARQAIBeAqA8QAfAZAkAQQA5AZBGAEIjUAAIgwACQg3AAgNgJgEhBUAivIBVh5IAEA6QAAAAABAAQAAAAAAABQABAAAAAAQAAABAAAAQAAALhMAvQBMgvAAgLQAAAAAAgBQAAAAgBAAQAAgBAAAAQgBAAAAAAIgEg6IgusGIgai9IBGg9IBFQCQg5CPhfArgEBIfAdIQAXgeAeAGIBrADIifC4IiYAMgEAigAdHQCDqtgsqgIBcg/QAwLnhQL+Qg3BFhPABQgKhxgDgugEBBUAaRIAAlvQBBhuCqhUIA6AiQhSA7gpBFIAAGPgAGAWmIM5g8QgbAUg0AFIrrA3gEBGHAA4IkzAAIAAmiQAshpBngxIAagLIB+gMQhZAxgoBgIAAGiIEEAAIAvRTIhJgrQg2AbgrAdgEBrNAOcIiWlUIBdjmIinAsIj6khIAPhaIEEErID+gvIhzE8ICOFkgAQgGwIBZgCQgUAEgeAAQgSAAgVgCgEhR6AESQDyALDDgaQi9Avj1ADgEgpuABWIBMiiIhvhfIgTiIIDwC2IijF7gEg8XgIvQBTg3BWhBIAAJpIipBNgA9nrEQgtiWhJh8IAAhrIE2jZQBMgoA7AfIk6DTIFQMMIh/AygEhRjgHjQDhh1DAj0IAAqgIgXgTQA+gjBCgfIBBA1IAAKgQkEFKlBBhgEAo4gQnIDah/IhXA0IBVJQIiTA1gEBDrgP4Qg8hqACgtIHqkhIlrDlQgHAmAUAeQCFDCDjCyQgtAyhZADQj4ixg8hpgEheHglfQhLAbhDAfQA5gjBVgXgEhY+gnSQhZAfhaAjQhLAWhFAZQCbhACogxgEhNVgqtQAugLArgGQhBANhBAPIApgLg");
	this.shape_1.setTransform(655.3182,275.711);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#3C00F6").s().p("EhMsArQIgOAAQhRgdgaiJQgCgEgGisIgEh0IgIkOQgPoqAFmEQAChzAohlQBgjwE6iiQCohWCCgnQDXhBBuBBQBCAyANBNIBYezQglDrjBBAIh8AOIgVACIimAAIoiAAIgEAAgEhEcARcIhxBZIA2RgQAPgHAOgIQBYg0Ayh+IhJwUgEgsmArLIBa9MQAFiohfhCIhrBqIilChIAAcrIn8AAMAAAgu0IipBpIiNBXIAAppIAAguQBJhDBThAQC+iTDziBIACgBIAAAAIASgKIBYgtQBlgrgECQIAADYIIgloQA7gwBFAnQCABtBXCVQBJB7AtCXQASA8AOBBQAgCbhABSIlbH9QEJCeAwFBMAAAAg0gEguLgCWIAjEBIAXCoICjl7Ijwi2gEhVmArLQmXgLmVALInJAAIEOlnMgDKgzIIj+AtQhzmdAgnhQA4iuB+iLIAYgaIAagZQAwgtA4gqQBlhZCkg/QBDgfBLgbIACgBIAEgBQBFgZBLgWQBagjBZgfQDAhEC3g2QCogxChglQBBgPBBgNIBRgPQFahSC5DTQBYBmAzCoQC9RahzOgQh8HwqGBXQjDAajygLIADAjMAC3AmBgEhPTgXqQkuCqjJD8IBtJ2IAGAiQFBhhEElKIAAqgIhBg1QhCAfg+AjgEgdsAq9IgpiBQgKgjA2gwIE7kxMABBgopIiqA0IhmAgIgHgSIlQsMIE6jTIAigXQBWgtA/AtIBoBWIeNimIAAO7I0ZA+MgBdAnnIC5DvIAAFjgEgHzAq3QgLjYgJjZQgyy5AdzMIAAgFQLniFOKA/QBXAGAAA2IAAHtQgfBQiUAQIg2ACQgpgEgbAGIhZACIqOAUIAAGJQJIgaGnAhIAAG+QgHBHhnAKIhaAHIs5A8IgBAUIhGTogEAxLAqyIgtAAIiKgCMAAAg0PIipAoIjUAxIgBgHIhVpQIBXg0IJklrIABAAIABAAICRhXQDPg+BcBLQBgC5AEDuQgGZ1hAZhII2grICYgMICfi4IAJgLQAXgeAfAGQDoAFD4AQQBVAFgUBfIgXBnIBMGlQADB1ihCRIiHAAInoAEgEAWNAqXIgqmTMAAAggsQgEgbBMg3QFzj4FHhaIBAgRQEVg/B8C0QBQBgAWCvQA4IbgfH7IAAR+QhlFbitABgAf9IPIhbBAQgmKCAqKLQADAuAKBxQBPgBA3hFQBQr+gwrngEBZRAqUQhGgEg5gZQgkgQgfgZQgqg8gIheIgCgRIgIidIgxt/Qgcn4AKmlQAKmmAMl+QALkPARkOQABhgBvhYIAUgQQDUipFMhcIAMgDIAggIQA6gMA2gHQC7gZCSAsQBZAbBJA0QC6CkAcEpQBLSmg/R8QgVF+gkF5IgEAoQgHBKgXA8Qg9CiiyA+gEBf5ACCIgxEnImICEIFZC+IAAFzIEPjxIErBEIBSATIiOlkIBzk8Ij+AvIkEkrgEBAEAamIAAmPQAphFBSg7IAOgKQArgdA2gbIBJArIgvxTIkEAAIAAmiQAnhgBagxIARgJIAagLIMUhLQA5AbALA+QAKA2ADA4QAEAvACAvIAFC/IiOBlIBCR/IBVAAQAcBugKBxQgDAlgRAkQgSAlgUAlIgUAhQg8BhhYBPgEBBDgRyQgUgeAHgmIFrjlIACgBIAAAAIBUg2QCuAgCKB1QAuAmAwAiQA5CdiNBlQhCAxhDAtQh+BXiLBAQjjiyiFjCg");
	this.shape_2.setTransform(680.3188,273.617);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-39,-3.2,1421.7,554);


(lib.illustrationbtn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AANBeIAFhzIgnAAIALB+IhKgKIgOi6IBHgNIADAgIBFggIA1AyIgVCfg");
	this.shape.setTransform(259.55,37.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhLBVIgbhBIAMhaIBbgiIBaAiIAMBaIgaBBIhMAUgAgigaIAAAwIAiAVIAogWIgDgrIglgVg");
	this.shape_1.setTransform(235.375,37.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgehIIA+AAIAFDIIhJAIgAgXhbIgJgsIBDAAIgMAvg");
	this.shape_2.setTransform(217.075,34.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgyB1IgYg7IAEgzIgZAAIgQhPIAuAGIAFg7IBHgKIgHBQIAlAFIAAA5IgpAAIgDAnIAZAbIA+gVIAcA3IhhAdg");
	this.shape_3.setTransform(198.55,34.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AArBaIg0APIhDgUIgbhBIALhaIBbgiIAdAIIgBgIIA8AAIASDEIg9ANgAgYgfIgGAsIAdAZIAmgLIgEg+IgUgIg");
	this.shape_4.setTransform(173.5,37.65);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhUBgIgNi7IBGgMIADAlIAignIBEAYIAVBGIhFAVIgLgcIgmARIAJBrg");
	this.shape_5.setTransform(149.95,37.75);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgyB1IgYg7IAEgzIgaAAIgPhPIAuAGIAEg7IBHgKIgGBQIAlAFIAAA5IgpAAIgDAnIAZAbIA+gVIAcA3IhgAdg");
	this.shape_6.setTransform(125.5,34.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AhaBCIAmgrIAyAgIAWgDIAEgQIhwglIAPhZIBjgNIBBAlIglApIg1gdIgRAEIgEATIBtAgIgPBaIhlAOg");
	this.shape_7.setTransform(102,37.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AAaBJIhGAgIg2gyIAXifIBAAIIgHB2IApAAIgFhdIBKAKIAHCaIhHAMg");
	this.shape_8.setTransform(79.075,37.625);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgTCIIgSkPIBLAHIgHEIg");
	this.shape_9.setTransform(61.4,34.5);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgTCIIgSkPIBLAHIgHEIg");
	this.shape_10.setTransform(49.95,34.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgehIIA+AAIAFDIIhJAIgAgXhbIgJgsIBDAAIgMAvg");
	this.shape_11.setTransform(38.375,34.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFCC").s().p("AANBeIAFhzIgnAAIALB+IhKgKIgOi6IBHgNIADAgIBFggIA1AyIgVCfg");
	this.shape_12.setTransform(259.55,37.65);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFCC").s().p("AhLBVIgbhBIAMhaIBbgiIBaAiIAMBaIgaBBIhMAUgAgigaIAAAwIAiAVIAogWIgDgrIglgVg");
	this.shape_13.setTransform(235.375,37.65);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFCC").s().p("AgehIIA+AAIAFDIIhJAIgAgXhbIgJgsIBDAAIgMAvg");
	this.shape_14.setTransform(217.075,34.5);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFCC").s().p("AgyB1IgYg7IAEgzIgZAAIgQhPIAuAGIAFg7IBHgKIgHBQIAlAFIAAA5IgpAAIgDAnIAZAbIA+gVIAcA3IhhAdg");
	this.shape_15.setTransform(198.55,34.5);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFCC").s().p("AArBaIg0APIhDgUIgbhBIALhaIBbgiIAdAIIgBgIIA8AAIASDEIg9ANgAgYgfIgGAsIAdAZIAmgLIgEg+IgUgIg");
	this.shape_16.setTransform(173.5,37.65);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFCC").s().p("AhUBgIgNi7IBGgMIADAlIAignIBEAYIAVBGIhFAVIgLgcIgmARIAJBrg");
	this.shape_17.setTransform(149.95,37.75);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFCC").s().p("AgyB1IgYg7IAEgzIgaAAIgPhPIAuAGIAEg7IBHgKIgGBQIAlAFIAAA5IgpAAIgDAnIAZAbIA+gVIAcA3IhgAdg");
	this.shape_18.setTransform(125.5,34.5);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFCC").s().p("AhaBCIAmgrIAyAgIAWgDIAEgQIhwglIAPhZIBjgNIBBAlIglApIg1gdIgRAEIgEATIBtAgIgPBaIhlAOg");
	this.shape_19.setTransform(102,37.6);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFCC").s().p("AAaBJIhGAgIg2gyIAXifIBAAIIgHB2IApAAIgFhdIBKAKIAHCaIhHAMg");
	this.shape_20.setTransform(79.075,37.625);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFCC").s().p("AgTCIIgSkPIBLAHIgHEIg");
	this.shape_21.setTransform(61.4,34.5);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFCC").s().p("AgTCIIgSkPIBLAHIgHEIg");
	this.shape_22.setTransform(49.95,34.5);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFCC").s().p("AgehIIA+AAIAFDIIhJAIgAgXhbIgJgsIBDAAIgMAvg");
	this.shape_23.setTransform(38.375,34.5);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFCC").s().p("AAKBNIAFheIggAAIAJBnIg9gIIgLiZIA6gKIACAaIA5gaIAsApIgSCCg");
	this.shape_24.setTransform(243.175,36.2);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFCC").s().p("Ag+BFIgWg0IAKhLIBLgbIBKAbIAKBLIgWA0Ig+ARgAgcgWIAAAoIAcARIAhgSIgDgiIgegTg");
	this.shape_25.setTransform(222.825,36.2);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFCC").s().p("AgYg7IAyAAIAFClIg9AGgAgThLIgHgkIA3AAIgKAng");
	this.shape_26.setTransform(207.275,33.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFCC").s().p("AgpBfIgUgwIAEgqIgVAAIgNhAIAmAGIAEgyIA6gIIgFBCIAdAEIAAAuIghAAIgCAhIAUAWIAzgRIAXAtIhPAYg");
	this.shape_27.setTransform(191.5,33.6);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFCC").s().p("AAjBJIgqANIg4gRIgWg0IAKhLIBKgbIAYAHIgBgHIAxAAIAPCgIgyALgAgUgZIgFAkIAZAUIAfgJIgFgzIgQgGg");
	this.shape_28.setTransform(170.425,36.2);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFCC").s().p("AhFBPIgLiZIA6gKIADAeIAbggIA4ATIARA6Ig4ARIgKgXIgeAOIAHBYg");
	this.shape_29.setTransform(150.525,36.275);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFCC").s().p("AgpBfIgUgwIADgqIgUAAIgNhAIAmAGIADgyIA7gIIgGBCIAfAEIAAAuIgiAAIgCAhIAVAWIAzgRIAWAtIhPAYg");
	this.shape_30.setTransform(129.9,33.6);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFCC").s().p("AhJA1IAfgjIApAbIASgDIACgNIhbgeIAMhJIBRgLIA1AfIgdAhIgsgXIgPADIgCAQIBZAaIgMBKIhTALg");
	this.shape_31.setTransform(110.1,36.175);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFCC").s().p("AAVA8Ig5AaIgsgpIATiCIA0AGIgGBhIAiAAIgEhMIA8AIIAGB+Ig6AKg");
	this.shape_32.setTransform(90.75,36.15);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFCC").s().p("AgQBwIgOjfIA9AGIgGDZg");
	this.shape_33.setTransform(75.725,33.6);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFCC").s().p("AgQBwIgOjfIA9AGIgGDZg");
	this.shape_34.setTransform(65.775,33.6);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFCC").s().p("AgYg7IAyAAIAFClIg9AGgAgThLIgHgkIA3AAIgKAng");
	this.shape_35.setTransform(55.725,33.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12}]},1).to({state:[{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24}]},1).wait(1));

	// Layer_1
	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#3A9BFC").s().p("AFIFMIpugFQiIgCjGAHIpiAAQjXgwgWjMQgVjMCEhuQCEhtDCATIGaAAQYVgOEYAHQA5ABBxBaQBwBagODYQgPDaikAYQilAZigABIhvABQi1AAlhgDg");
	this.shape_36.setTransform(150.3572,33.6289);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#6666FF").s().p("AFIFMIpugFQiIgCjGAHIpiAAQjXgwgWjMQgVjMCEhuQCEhtDCATIGaAAQYVgOEYAHQA5ABBxBaQBwBagODYQgPDaikAYQilAZigABIhvABQi1AAlhgDg");
	this.shape_37.setTransform(150.3572,33.6289);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#6666FF").s().p("AEnEgIougEQh7gCixAGIokAAQjBgpgTiyQgTixB2hfQB3hgCuARIFwAAQV1gMD8AGQAzABBlBOQBlBOgNC8QgNC+iUAVQiUAViPACIhPAAQihAAlTgDg");
	this.shape_38.setTransform(150.3429,33.6611);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_36}]}).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2.5,0.2,295.7,66.89999999999999);


(lib.homebtn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgECfIhmgfIgphhIATiKICkgzIBtAnIgbCLIiaAAIAsAmIB1APIAXBWgAgjg+IgFAZIBvAAIAFgWIgwgbg");
	this.shape.setTransform(181.3,54.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("ABhCOIAKivIgsAAIgbDAIhfgRIAKivIg9AAIAQDAIhxgPIgUkbIBrgTIAEAxIBqgxIA0AwIBpgwIBRBLIghDyg");
	this.shape_1.setTransform(139.75,54.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhzCAIgohhIASiKICKgzICJAzIASCKIgoBhIhzAfgAg1goIAABJIA1AgIA9giIgGhAIg3gig");
	this.shape_2.setTransform(96.8,54.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AA7AgIhqAAIAOCrIhwgPIgdmKIBsAAIAMCWIBzAAIADiWIBvAHIgMGPIhsAGg");
	this.shape_3.setTransform(58.875,49.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFCC").s().p("AgECfIhmgfIgphhIATiKICkgzIBtAnIgbCLIiaAAIAsAmIB1APIAXBWgAgjg+IgFAZIBvAAIAFgWIgwgbg");
	this.shape_4.setTransform(181.3,54.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFCC").s().p("ABhCOIAKivIgsAAIgbDAIhfgRIAKivIg9AAIAQDAIhxgPIgUkbIBrgTIAEAxIBqgxIA0AwIBpgwIBRBLIghDyg");
	this.shape_5.setTransform(139.75,54.425);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFCC").s().p("AhzCAIgohhIASiKICKgzICJAzIASCKIgoBhIhzAfgAg1goIAABJIA1AgIA9giIgGhAIg3gig");
	this.shape_6.setTransform(96.8,54.425);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFCC").s().p("AA7AgIhqAAIAOCrIhwgPIgdmKIBsAAIAMCWIBzAAIADiWIBvAHIgMGPIhsAGg");
	this.shape_7.setTransform(58.875,49.65);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFCC").s().p("AgDCEIhVgaIgihQIAPhzICJgqIBaAgIgWB0IiAAAIAkAfIBhAMIAUBIgAgdgzIgEAUIBbAAIAFgSIgogXg");
	this.shape_8.setTransform(161.225,49.125);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFCC").s().p("ABRB2IAIiRIgkAAIgWCfIhQgOIAIiRIgyAAIANCfIhdgMIgRjsIBZgPIADAoIBYgoIArAoIBXgoIBDA+IgcDJg");
	this.shape_9.setTransform(126.175,49.125);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFCC").s().p("AhfBqIgihQIAPhzIBzgqIByAqIAPBzIgiBQIhfAagAgsghIAAA8IAsAbIAygcIgEg2Igugbg");
	this.shape_10.setTransform(90.025,49.125);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFCC").s().p("AAxAaIhYAAIAMCPIhdgMIgYlIIBZAAIAKB9IBfAAIADh9IBcAGIgKFMIhZAEg");
	this.shape_11.setTransform(58.05,45.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]},1).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8}]},1).wait(1));

	// Layer_1
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#3A9BFC").s().p("Ax0D0QhYj/BxjzQBxj0CjAMIZWAAQBjgLBoBAQBpA/BACrQA/CrhfEXQgpBWhWBKQhdBPh4gCI5WAAIgRABQjIAAhUj1g");
	this.shape_12.setTransform(117.9836,48.842);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#6666FF").s().p("Ax0D0QhYj/BxjzQBxj0CjAMIZWAAQBjgLBoBAQBpA/BACrQA/CrhfEXQgpBWhWBKQhdBPh4gCI5WAAIgRABQjIAAhUj1g");
	this.shape_13.setTransform(117.9836,48.842);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#6666FF").s().p("AwsDkQhSjuBqjkQBqjkCZALIXvAAQBcgKBiA8QBiA7A7CgQA8CghZEFQgmBRhRBFQhXBKhwgCI3vAAIgRABQi7AAhPjmg");
	this.shape_14.setTransform(110.4996,45.7439);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_12}]}).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,236,97.7);


(lib.表格 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.OrangeWhiteGradientCreativePortfolioPresentation7();
	this.instance.setTransform(0,0,1,1.0293);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1111.6);


(lib.contactmebtn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgCBsIhFgVIgchCIAMhdIBwgjIBJAaIgSBeIhoAAIAdAaIBPAKIAQA7gAgXgqIgEARIBLAAIAEgPIghgTg");
	this.shape.setTransform(257.875,40.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("ABCBgIAHh2IgeAAIgSCCIhBgMIAHh2IgqAAIALCCIhMgKIgOjAIBJgNIADAhIBIghIAjAhIBHghIA3AzIgXCkg");
	this.shape_1.setTransform(228.7,40.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgzB3IgZg8IAEg0IgaAAIgQhRIAvAGIAFg9IBJgKIgGBSIAlAGIAAA6IgqAAIgDAoIAaAcIBAgVIAcA3IhjAfg");
	this.shape_2.setTransform(181.875,37.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhGBXIgchCIAMhdIBwgjIBJAaIgYA6Ig2gVIgmAMIgGAtIAdAaIBAgSIAdA4IhkAfg");
	this.shape_3.setTransform(157.325,40.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAsBbIg1ARIhFgVIgchCIAMhdIBdgjIAeAJIgBgJIA9AAIASDJIg+AOgAgZggIgGAtIAeAaIAngLIgFhAIgUgIg");
	this.shape_4.setTransform(132.825,40.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgzB3IgZg8IAEg0IgaAAIgQhRIAvAGIAFg9IBJgKIgGBSIAlAGIAAA6IgqAAIgDAoIAaAcIBAgVIAcA3IhjAfg");
	this.shape_5.setTransform(107.425,37.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AANBgIAGh2IgoAAIALCCIhMgKIgOjAIBIgNIADAhIBHghIA3AzIgXCkg");
	this.shape_6.setTransform(82.625,40.45);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AhNBXIgchCIAMhdIBegjIBcAjIANBdIgbBCIhOAVgAgjgbIAAAxIAkAWIAogXIgDgsIgmgWg");
	this.shape_7.setTransform(57.9,40.45);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AhWBmIgjhLIARh5IB2gtIBsA0Ig2A7Ig1geIg0AOIgIA7IAfAyIBIgiIAuA7Ih2Axg");
	this.shape_8.setTransform(32.05,37.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFCC").s().p("AgCBsIhFgVIgchCIAMhdIBwgjIBJAaIgSBeIhoAAIAdAaIBPAKIAQA7gAgXgqIgEARIBLAAIAEgPIghgTg");
	this.shape_9.setTransform(257.875,40.45);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFCC").s().p("ABCBgIAHh2IgeAAIgSCCIhBgMIAHh2IgqAAIALCCIhMgKIgOjAIBJgNIADAhIBIghIAjAhIBHghIA3AzIgXCkg");
	this.shape_10.setTransform(228.7,40.45);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFCC").s().p("AgzB3IgZg8IAEg0IgaAAIgQhRIAvAGIAFg9IBJgKIgGBSIAlAGIAAA6IgqAAIgDAoIAaAcIBAgVIAcA3IhjAfg");
	this.shape_11.setTransform(181.875,37.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFCC").s().p("AhGBXIgchCIAMhdIBwgjIBJAaIgYA6Ig2gVIgmAMIgGAtIAdAaIBAgSIAdA4IhkAfg");
	this.shape_12.setTransform(157.325,40.45);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFCC").s().p("AAsBbIg1ARIhFgVIgchCIAMhdIBdgjIAeAJIgBgJIA9AAIASDJIg+AOgAgZggIgGAtIAeAaIAngLIgFhAIgUgIg");
	this.shape_13.setTransform(132.825,40.45);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFCC").s().p("AgzB3IgZg8IAEg0IgaAAIgQhRIAvAGIAFg9IBJgKIgGBSIAlAGIAAA6IgqAAIgDAoIAaAcIBAgVIAcA3IhjAfg");
	this.shape_14.setTransform(107.425,37.2);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFCC").s().p("AANBgIAGh2IgoAAIALCCIhMgKIgOjAIBIgNIADAhIBHghIA3AzIgXCkg");
	this.shape_15.setTransform(82.625,40.45);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFCC").s().p("AhNBXIgchCIAMhdIBegjIBcAjIANBdIgbBCIhOAVgAgjgbIAAAxIAkAWIAogXIgDgsIgmgWg");
	this.shape_16.setTransform(57.9,40.45);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFCC").s().p("AhWBmIgjhLIARh5IB2gtIBsA0Ig2A7Ig1geIg0AOIgIA7IAfAyIBIgiIAuA7Ih2Axg");
	this.shape_17.setTransform(32.05,37.2);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFCC").s().p("AgCBeIg8gSIgZg6IALhRIBigeIBAAXIgQBSIhbAAIAaAWIBFAJIAOAzgAgUgkIgDAOIBBAAIADgMIgcgRg");
	this.shape_18.setTransform(247.525,37.825);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFCC").s().p("AA6BUIAFhnIgaAAIgPBxIg5gKIAGhnIgkAAIAJBxIhCgIIgMioIA/gLIACAdIBAgdIAeAcIA+gcIAwAsIgUCPg");
	this.shape_19.setTransform(221.675,37.825);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFCC").s().p("AgsBpIgWg1IADguIgXAAIgNhHIApAGIAEg1IA/gJIgFBHIAgAFIAAAzIgkAAIgCAjIAWAZIA4gTIAYAxIhWAbg");
	this.shape_20.setTransform(179.95,35);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFCC").s().p("Ag9BMIgZg6IALhRIBigeIBAAXIgVAzIgvgUIghAMIgGAnIAaAWIA3gQIAaAyIhYAag");
	this.shape_21.setTransform(158.075,37.825);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFCC").s().p("AAmBQIguAOIg8gSIgZg6IALhRIBRgeIAaAHIgBgHIA2AAIAQCwIg3ALgAgVgbIgGAnIAbAWIAigKIgFg3IgRgIg");
	this.shape_22.setTransform(136.225,37.825);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFCC").s().p("AgtBpIgVg1IADguIgWAAIgPhHIAqAGIAEg1IA/gJIgFBHIAgAFIAAAzIgkAAIgCAjIAXAZIA3gTIAYAxIhWAbg");
	this.shape_23.setTransform(113.65,35);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFCC").s().p("AALBUIAFhnIgjAAIAKBxIhCgIIgNioIBAgLIACAdIA/gdIAvAsIgTCPg");
	this.shape_24.setTransform(91.6,37.825);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFCC").s().p("AhDBMIgZg6IALhRIBSgeIBRAeIALBRIgYA6IhEASgAgfgXIAAArIAfATIAkgUIgDgmIghgUg");
	this.shape_25.setTransform(69.575,37.825);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFCC").s().p("AhLBZIgfhCIAPhqIBogmIBeAtIgvAzIgugZIguALIgHA0IAbAtIA/gfIAoA0IhnArg");
	this.shape_26.setTransform(46.575,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9}]},1).to({state:[{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18}]},1).wait(1));

	// Layer_1
	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#3A9BFC").s().p("ACBFZIoqgFQh6gCiwAHIofAAQjAgxgTjVQgTjTB2hyQB1hyCtAUIFtAAQVsgPD8AEQD8AEBMAKQBMAKBNA7QBNA7AGDbQAGDciOBQQh4AhlMABIiJABQkZAAlagEg");
	this.shape_27.setTransform(148.0824,34.851);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#6666FF").s().p("ACBFZIoqgFQh6gCiwAHIofAAQjAgxgTjVQgTjTB2hyQB1hyCtAUIFtAAQVsgPD8AEQD8AEBMAKQBMAKBNA7QBNA7AGDbQAGDciOBQQh4AhlMABIiJABQkZAAlagEg");
	this.shape_28.setTransform(148.0824,34.851);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#6666FF").s().p("AB6EuIoNgFQh0gBinAGIoDAAQi2grgSi6QgSi5BwhkQBvhjCkARIFaAAQUlgNDvADQDvAEBIAJQBIAJBJAzQBJA0AGC/QAGDBiHBGQhyAdk7ABIiRAAQkFAAk/gDg");
	this.shape_29.setTransform(148.0882,34.8571);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_27}]}).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,296.2,69.7);


(lib.characterdesignbtn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAQB7IAIiXIgzAAIAOClIhhgMIgSj1IBdgQIADAqIBbgqIBGBBIgdDQg");
	this.shape.setTransform(476,53.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ah5CMIAgg/IBjAeIAXgtIh9gjIgjh8ICMhQIBhAMIASDxIggBMIhZAbgAgphNIAQA3IA0AOIgBgQIgHhXg");
	this.shape_1.setTransform(445.775,57.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgnhfIBRAAIAHEIIhhAKgAgfh3IgMg7IBZAAIgQA+g");
	this.shape_2.setTransform(423.85,49.55);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("Ah2BVIAyg3IBBAqIAegFIAEgUIiTgxIAUh0ICCgSIBVAxIgxA2IhFgmIgXAFIgFAZICPArIgTB1IiGASg");
	this.shape_3.setTransform(402.65,53.625);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgDCJIhYgaIgkhUIAQh3ICOgsIBeAhIgXB4IiFAAIAmAhIBlANIAUBKgAgeg1IgEAVIBfAAIAFgTIgqgXg");
	this.shape_4.setTransform(374.125,53.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AiJioIBngJICXA3IAVCXIgtBeIhbAuIhmAJgAgGBWIAvhIIgKhLIg2gMg");
	this.shape_5.setTransform(343.8,49.55);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhuB+IgSj1IBdgQIADAwIAsgyIBbAeIAaBdIhaAbIgOglIgyAWIAMCNg");
	this.shape_6.setTransform(293.7,53.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgDCJIhYgaIgkhUIAQh3ICOgsIBeAhIgXB4IiFAAIAmAhIBlANIAUBKgAgeg1IgEAVIBfAAIAFgTIgqgXg");
	this.shape_7.setTransform(263.825,53.675);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AhCCYIgehMIAEhEIghAAIgVhnIA9AJIAGhOIBdgOIgIBpIAwAHIAABKIg2AAIgEA1IAiAjIBRgcIAkBIIh+Ang");
	this.shape_8.setTransform(233.2,49.55);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AhaBvIgkhUIAQh3ICPgsIBdAhIgeBKIhFgcIgwARIgIA5IAlAhIBRgXIAlBHIiAAng");
	this.shape_9.setTransform(202.75,53.675);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AA4B1IhEAUIhYgaIgkhUIAQh3IB2gsIAmALIgBgLIBPAAIAXEAIhQARgAgggoIgIA5IAnAhIAygPIgHhRIgZgLg");
	this.shape_10.setTransform(172.325,53.675);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AhuB+IgSj1IBdgQIAEAwIAsgyIBaAeIAaBdIhZAbIgQglIgxAWIAMCNg");
	this.shape_11.setTransform(142.45,53.8);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AA4B1IhEAUIhYgaIgkhUIAQh3IB2gsIAmALIgBgLIBPAAIAXEAIhQARgAgggoIgIA5IAnAhIAygPIgHhRIgZgLg");
	this.shape_12.setTransform(111.475,53.675);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAcAMIgzAAIAOCnIhigNIgZlYIBgAUIAIBpIBbgqIBGBBIgaDAIhYARg");
	this.shape_13.setTransform(80.6,49.55);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AhuCCIgthfIAVibICYg5ICKBCIhFBLIhDglIhDAQIgKBMIAnBAIBcgsIA7BMIiXA/g");
	this.shape_14.setTransform(49.075,49.55);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFCC").s().p("AAQB7IAIiXIgzAAIAOClIhhgMIgSj1IBdgQIADAqIBbgqIBGBBIgdDQg");
	this.shape_15.setTransform(476,53.675);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFCC").s().p("Ah5CMIAgg/IBjAeIAXgtIh9gjIgjh8ICMhQIBhAMIASDxIggBMIhZAbgAgphNIAQA3IA0AOIgBgQIgHhXg");
	this.shape_16.setTransform(445.775,57.8);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFCC").s().p("AgnhfIBRAAIAHEIIhhAKgAgfh3IgMg7IBZAAIgQA+g");
	this.shape_17.setTransform(423.85,49.55);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFCC").s().p("Ah2BVIAyg3IBBAqIAegFIAEgUIiTgxIAUh0ICCgSIBVAxIgxA2IhFgmIgXAFIgFAZICPArIgTB1IiGASg");
	this.shape_18.setTransform(402.65,53.625);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFCC").s().p("AgDCJIhYgaIgkhUIAQh3ICOgsIBeAhIgXB4IiFAAIAmAhIBlANIAUBKgAgeg1IgEAVIBfAAIAFgTIgqgXg");
	this.shape_19.setTransform(374.125,53.675);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFCC").s().p("AiJioIBngJICXA3IAVCXIgtBeIhbAuIhmAJgAgGBWIAvhIIgKhLIg2gMg");
	this.shape_20.setTransform(343.8,49.55);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFCC").s().p("AhuB+IgSj1IBdgQIADAwIAsgyIBbAeIAaBdIhaAbIgOglIgyAWIAMCNg");
	this.shape_21.setTransform(293.7,53.8);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFCC").s().p("AgDCJIhYgaIgkhUIAQh3ICOgsIBeAhIgXB4IiFAAIAmAhIBlANIAUBKgAgeg1IgEAVIBfAAIAFgTIgqgXg");
	this.shape_22.setTransform(263.825,53.675);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFCC").s().p("AhCCYIgehMIAEhEIghAAIgVhnIA9AJIAGhOIBdgOIgIBpIAwAHIAABKIg2AAIgEA1IAiAjIBRgcIAkBIIh+Ang");
	this.shape_23.setTransform(233.2,49.55);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFCC").s().p("AhaBvIgkhUIAQh3ICPgsIBdAhIgeBKIhFgcIgwARIgIA5IAlAhIBRgXIAlBHIiAAng");
	this.shape_24.setTransform(202.75,53.675);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFCC").s().p("AA4B1IhEAUIhYgaIgkhUIAQh3IB2gsIAmALIgBgLIBPAAIAXEAIhQARgAgggoIgIA5IAnAhIAygPIgHhRIgZgLg");
	this.shape_25.setTransform(172.325,53.675);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFCC").s().p("AhuB+IgSj1IBdgQIAEAwIAsgyIBaAeIAaBdIhZAbIgQglIgxAWIAMCNg");
	this.shape_26.setTransform(142.45,53.8);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFCC").s().p("AA4B1IhEAUIhYgaIgkhUIAQh3IB2gsIAmALIgBgLIBPAAIAXEAIhQARgAgggoIgIA5IAnAhIAygPIgHhRIgZgLg");
	this.shape_27.setTransform(111.475,53.675);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFCC").s().p("AAcAMIgzAAIAOCnIhigNIgZlYIBgAUIAIBpIBbgqIBGBBIgaDAIhYARg");
	this.shape_28.setTransform(80.6,49.55);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFCC").s().p("AhuCCIgthfIAVibICYg5ICKBCIhFBLIhDglIhDAQIgKBMIAnBAIBcgsIA7BMIiXA/g");
	this.shape_29.setTransform(49.075,49.55);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFCC").s().p("AAOBsIAHiFIgtAAIAMCSIhVgLIgQjYIBSgOIADAlIBQglIA+A5IgaC4g");
	this.shape_30.setTransform(453.425,50.5);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFCC").s().p("AhqB7IAcg3IBXAbIAUgpIhugfIgfhtIB8hGIBVALIAQDUIgdBDIhNAYgAgkhDIAOAwIAuALIgBgNIgGhNg");
	this.shape_31.setTransform(426.375,54.15);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFCC").s().p("AgjhTIBIAAIAGDoIhVAJgAgbhpIgKgzIBNAAIgOA2g");
	this.shape_32.setTransform(406.725,46.85);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFCC").s().p("AhoBLIAsgxIA5AlIAbgDIAEgSIiCgrIARhoIBzgOIBLAqIgrAwIg9giIgVAEIgEAXIB+AlIgRBoIh1APg");
	this.shape_33.setTransform(387.65,50.45);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFCC").s().p("AgCB5IhPgYIgfhKIAOhpIB+gmIBSAdIgUBqIh1AAIAhAdIBZAMIASBBgAgbgvIgDASIBUAAIAEgPIglgWg");
	this.shape_34.setTransform(362.125,50.5);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFCC").s().p("Ah5iUIBbgIICFAxIATCFIgoBSIhQApIhaAIgAgFBLIApg/IgJhBIgvgLg");
	this.shape_35.setTransform(335.025,46.85);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFCC").s().p("AhhBvIgQjYIBSgOIADAqIAngsIBPAbIAYBRIhPAZIgOghIgrATIAKB8g");
	this.shape_36.setTransform(290.175,50.6);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFCC").s().p("AgCB5IhPgYIgfhKIAOhpIB+gmIBSAdIgUBqIh1AAIAhAdIBZAMIASBBgAgbgvIgDASIBUAAIAEgPIglgWg");
	this.shape_37.setTransform(263.425,50.5);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFCC").s().p("Ag6CGIgbhDIAEg7IgdAAIgShbIA1AHIAFhFIBTgLIgIBcIAqAGIAABCIgvAAIgDAuIAdAeIBHgYIAhA/IhwAjg");
	this.shape_38.setTransform(236.05,46.85);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFCC").s().p("AhPBhIgghKIAPhpIB9gmIBTAdIgbBCIg9gZIgrAPIgHAyIAhAdIBIgVIAhA/IhxAjg");
	this.shape_39.setTransform(208.8,50.5);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFCC").s().p("AAyBnIg8ASIhPgYIgehKIANhpIBpgmIAhAJIAAgJIBEAAIAVDiIhGAPgAgcgjIgHAyIAiAdIAsgNIgGhIIgWgJg");
	this.shape_40.setTransform(181.6,50.5);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFCC").s().p("AhhBvIgQjYIBSgOIADAqIAngsIBPAbIAYBRIhPAZIgOghIgrATIAKB8g");
	this.shape_41.setTransform(154.925,50.6);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFCC").s().p("AAxBnIg7ASIhOgYIgghKIAOhpIBpgmIAhAJIgBgJIBFAAIAUDiIhGAPgAgbgjIgIAyIAjAdIAsgNIgHhIIgWgJg");
	this.shape_42.setTransform(127.2,50.5);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFCC").s().p("AAYAKIgtAAIANCUIhWgMIgWkuIBTAQIAIBeIBRglIA9A4IgYCqIhMAPg");
	this.shape_43.setTransform(99.65,46.85);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFFFCC").s().p("AhgBzIgphVIATiIICGgyIB6A5Ig9BDIg8ggIg6AOIgJBDIAjA5IBRgnIAzBCIiEA4g");
	this.shape_44.setTransform(71.45,46.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15}]},1).to({state:[{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30}]},1).wait(1));

	// Layer_1
	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#3A9BFC").s().p("ADXHuIubgIQjLgDklAKIuKAAQlAhGggkwQgfkvDEiiQDEiiEgAbIJhAAUAkHgAVAGkAAGQGkAFB/APQB+APCABUQCABUALE5QAKE6juBzQjHAvooACIj1AAQnOAAo2gEg");
	this.shape_45.setTransform(259.8367,48.309);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#6666FF").s().p("ADXHuIubgIQjLgDklAKIuKAAQlAhGggkwQgfkvDEiiQDEiiEgAbIJhAAUAkHgAVAGkAAGQGkAFB/APQB+APCABUQCABUALE5QAKE6juBzQjHAvooACIj1AAQnOAAo2gEg");
	this.shape_46.setTransform(259.8367,48.309);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#6666FF").s().p("ADKGgItlgHQjAgCkUAIItWAAQktg7gej/Qgej/C5iJQC5iJEQAYII9AAUAiCgASAGMAAFQGMAFB3AMQB3AMB5BIQB5BGAKEHQAJEIjgBhQi8AooIABIj4AAQmtAAoLgDg");
	this.shape_47.setTransform(259.8845,48.3473);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_45}]}).to({state:[{t:this.shape_46}]},1).to({state:[{t:this.shape_47}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(13.2,-1.5,493.40000000000003,99.7);


(lib.cd1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.OrangeWhiteGradientCreativePortfolioPresentation2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1920,1080);


(lib.bg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.OrangeWhiteGradientCreativePortfolioPresentation7();
	this.instance.setTransform(1920,777.95,1,0.7203,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1920,778);


(lib.backbtn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgQA8IAIBJIhSASIgVktIBQARIAKCAIAigXIALg0IBSAAIgaBdIgpATIBJBYIhJAfg");
	this.shape.setTransform(175.35,33.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AhMBdIgdhGIAMhlIB5glIBOAcIgZA/Ig6gYIgpAOIgHAxIAgAbIBEgTIAfA8IhrAhg");
	this.shape_1.setTransform(153.1,37.175);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAvBjIg5ARIhLgXIgdhGIANhlIBkglIAfAJIAAgJIBCAAIATDYIhDAPgAgbgiIgHAxIAhAbIAqgMIgGhFIgVgJg");
	this.shape_2.setTransform(129.975,37.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhtCBIgVkEICggTIBXBLIggA3IAuAsIhLB/gAgtANIAKA1IAvAIIAdguIgagUgAgzhRIAGAtIAxgFIASgXIgbgYg");
	this.shape_3.setTransform(105.075,33.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FFFFFF").ss(5,1,1).p("AjogFICBBhAjogFICThWAjogFIHRAA");
	this.shape_4.setTransform(47.85,36.2);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgNA0IAGA+IhGAPIgTkCIBGAPIAJBuIAdgUIAJgtIBGAAIgWBQIgjARIA/BLIg/Aag");
	this.shape_5.setTransform(162.4,33.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhBBQIgag9IAMhWIBmggIBFAZIgXA2IgygVIgiAMIgGApIAbAYIA7gRIAbA0IhdAcg");
	this.shape_6.setTransform(143.275,36.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AApBUIgxAPIhAgTIgag9IALhWIBWggIAcAIIgBgIIA4AAIARC6Ig5AMgAgXgdIgFApIAcAYIAkgKIgGg8IgSgHg");
	this.shape_7.setTransform(123.35,36.5);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AheBvIgSjfICKgRIBLBAIgcAwIAoAlIhABtgAgnALIAJAuIAoAHIAZgpIgWgQgAgshGIAFAnIAqgEIAQgUIgXgVg");
	this.shape_8.setTransform(101.975,33.5);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f().s("#FFFFFF").ss(5,1,1).p("AixgDIBiBJAixgDIBwhCAixgDIFjAA");
	this.shape_9.setTransform(47.9,36.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5}]},1).wait(1));

	// Layer_1
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#3333FF").s().p("Ar8FdQhqgLhEhLQjwjfDQkZQBZhZCEgSIXZAAQByAHBRAzQDxDujiFBQhJBPiJABg");
	this.shape_10.setTransform(106.7591,34.925);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#49DBFF").s().p("Ar8FdQhqgLhEhLQjwjfDQkZQBZhZCEgSIXZAAQByAHBRAzQDxDujiFBQhJBPiJABg");
	this.shape_11.setTransform(106.7591,34.925);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#49DBFF").s().p("Aq/E4QhhgKg/hDQjdjHDAj8QBShPB5gQIVhAAQBpAGBKAuQDeDUjPEgQhEBGh+ABg");
	this.shape_12.setTransform(106.7619,34.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10}]}).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,213.6,69.9);


(lib.animaticbtn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhGBXIgchCIAMhdIBwgiIBJAZIgYA6Ig2gVIgmAMIgGAtIAdAaIBAgSIAdA4IhkAfg");
	this.shape.setTransform(200.325,38.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgehKIA/AAIAFDOIhLAIgAgYheIgJgtIBFAAIgMAwg");
	this.shape_1.setTransform(182.3,35.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgzB4IgZg9IAEg0IgaAAIgQhRIAvAHIAFg+IBJgKIgGBSIAlAGIAAA6IgqAAIgDApIAaAbIBAgVIAcA4IhjAeg");
	this.shape_2.setTransform(163.325,35.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAsBcIg1AQIhFgVIgchCIAMhdIBdgiIAeAIIgBgIIA9AAIASDIIg+AOgAgZggIgGAtIAeAaIAngLIgFhAIgUgIg");
	this.shape_3.setTransform(137.725,38.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("ABCBgIAHh2IgeAAIgSCCIhBgMIAHh2IgqAAIAMCCIhNgKIgNjAIBIgMIADAgIBIggIAiAfIBIgfIA2AyIgWCkg");
	this.shape_4.setTransform(107.85,38.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgehKIA/AAIAGDOIhNAIgAgYheIgJgtIBFAAIgMAwg");
	this.shape_5.setTransform(84.05,35.2);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AANBgIAGh2IgoAAIALCCIhMgKIgOjAIBIgMIADAgIBHggIA3AyIgXCkg");
	this.shape_6.setTransform(65.975,38.45);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAlBMIhFAPIgMAxIhQAAIBXkXIBYATIBKD/IhOAFgAgUAPIAsgLIgUg5g");
	this.shape_7.setTransform(40.1,35.2);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFCC").s().p("AhGBXIgchCIAMhdIBwgiIBJAZIgYA6Ig2gVIgmAMIgGAtIAdAaIBAgSIAdA4IhkAfg");
	this.shape_8.setTransform(200.325,38.45);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFCC").s().p("AgehKIA/AAIAFDOIhLAIgAgYheIgJgtIBFAAIgMAwg");
	this.shape_9.setTransform(182.3,35.2);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFCC").s().p("AgzB4IgZg9IAEg0IgaAAIgQhRIAvAHIAFg+IBJgKIgGBSIAlAGIAAA6IgqAAIgDApIAaAbIBAgVIAcA4IhjAeg");
	this.shape_10.setTransform(163.325,35.2);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFCC").s().p("AAsBcIg1AQIhFgVIgchCIAMhdIBdgiIAeAIIgBgIIA9AAIASDIIg+AOgAgZggIgGAtIAeAaIAngLIgFhAIgUgIg");
	this.shape_11.setTransform(137.725,38.45);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFCC").s().p("ABCBgIAHh2IgeAAIgSCCIhBgMIAHh2IgqAAIAMCCIhNgKIgNjAIBIgMIADAgIBIggIAiAfIBIgfIA2AyIgWCkg");
	this.shape_12.setTransform(107.85,38.45);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFCC").s().p("AgehKIA/AAIAGDOIhNAIgAgYheIgJgtIBFAAIgMAwg");
	this.shape_13.setTransform(84.05,35.2);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFCC").s().p("AANBgIAGh2IgoAAIALCCIhMgKIgOjAIBIgMIADAgIBHggIA3AyIgXCkg");
	this.shape_14.setTransform(65.975,38.45);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFCC").s().p("AAlBMIhFAPIgMAxIhQAAIBXkXIBYATIBKD/IhOAFgAgUAPIAsgLIgUg5g");
	this.shape_15.setTransform(40.1,35.2);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFCC").s().p("Ag9BMIgZg6IALhRIBigeIBAAXIgVAzIgvgUIghAMIgGAnIAaAWIA3gQIAaAyIhYAag");
	this.shape_16.setTransform(191.425,35.825);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFCC").s().p("AgbhBIA4AAIAEC0IhBAIgAgVhSIgIgnIA9AAIgLAqg");
	this.shape_17.setTransform(175.3,33);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFCC").s().p("AgsBpIgWg1IADguIgXAAIgNhHIApAGIAEg1IBAgJIgGBHIAgAFIAAAzIgkAAIgCAkIAWAYIA4gUIAYAyIhWAbg");
	this.shape_18.setTransform(158.35,33);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFCC").s().p("AAmBQIguAOIg8gSIgZg6IALhRIBRgeIAaAHIgBgHIA2AAIAQCwIg3ALgAgVgbIgGAnIAbAWIAigKIgFg3IgRgIg");
	this.shape_19.setTransform(135.525,35.825);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFCC").s().p("AA6BUIAFhnIgaAAIgPBxIg5gKIAGhnIgkAAIAJBxIhCgIIgMioIA/gLIACAdIBAgdIAeAcIA+gcIAwAsIgUCPg");
	this.shape_20.setTransform(109.075,35.825);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFCC").s().p("AgahBIA3AAIAEC0IhBAIgAgVhSIgIgnIA8AAIgKAqg");
	this.shape_21.setTransform(87.85,33);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFCC").s().p("AALBUIAFhnIgjAAIAKBxIhCgIIgNioIBAgLIACAdIA/gdIAvAsIgTCPg");
	this.shape_22.setTransform(71.7,35.825);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFCC").s().p("AAhBDIg9ANIgLArIhFAAIBMj0IBMAQIBBDfIhEAFgAgSAOIAngKIgSgyg");
	this.shape_23.setTransform(48.675,33);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8}]},1).to({state:[{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16}]},1).wait(1));

	// Layer_1
	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#3A9BFC").s().p("Ax0CmQhYitBximQBxilCjAIIZWAAQBjgIBoAsQBpArBAB0QA/B1hfC9QgpA7hWAyQhdA2h4gCI5WAAIgRAAQjIAAhUimg");
	this.shape_24.setTransform(117.9836,33.2353);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#6666FF").s().p("Ax0CmQhYitBximQBxilCjAIIZWAAQBjgIBoAsQBpArBAB0QA/B1hfC9QgpA7hWAyQhdA2h4gCI5WAAIgRAAQjIAAhUimg");
	this.shape_25.setTransform(117.9836,33.2353);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#6666FF").s().p("AuvCbQhJiiBdiaQBeibCHAHIU+AAQBSgHBWApQBXAoA1BtQA0BthOCxQgiA3hIAvQhNAyhjgBI0+AAIgOAAQimAAhFicg");
	this.shape_26.setTransform(117.9897,33.2879);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_24}]}).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,236,66.5);


(lib.aboutmebtn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgDCJIhYgaIgkhUIAQh3ICOgsIBeAhIgXB4IiFAAIAmAhIBlANIAUBKgAgeg1IgEAVIBfAAIAFgTIgqgXg");
	this.shape.setTransform(249.925,55.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("ABUB7IAJiXIgmAAIgXClIhTgOIAIiXIg0AAIAOClIhhgMIgSj1IBdgQIADAqIBcgqIAsApIBbgpIBGBBIgdDQg");
	this.shape_1.setTransform(213.575,55.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhCCYIgehMIAEhDIghAAIgUhoIA8AJIAGhOIBdgOIgIBpIAwAHIAABLIg2AAIgEA0IAiAjIBQgcIAkBIIh+Ang");
	this.shape_2.setTransform(155.55,51.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAjBfIhdAqIhGhAIAdjRIBUALIgJCaIA2AAIgGh6IBgANIAJDJIhcAQg");
	this.shape_3.setTransform(124.25,55.425);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AhjBvIgjhUIAQh3IB3gsIB2AsIAQB3IgjBUIhjAagAgtgjIAABAIAtAbIA0gdIgEg4Igwgcg");
	this.shape_4.setTransform(93.925,55.475);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgQCpIABAKIhigNIgZlYIBgAUIAFBFIARgGICOAsIARB3IgkBUIhZAbgAgfgJIAIBcIAbAIIAmggIgIg7IgwgQg");
	this.shape_5.setTransform(62.65,51.35);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAvBiIhYASIgPA/IhnAAIBwllIBwAZIBfFFIhkAHgAgaATIA4gOIgZhJg");
	this.shape_6.setTransform(30.2,51.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFCC").s().p("AgDCJIhYgaIgkhUIAQh3ICOgsIBeAhIgXB4IiFAAIAmAhIBlANIAUBKgAgeg1IgEAVIBfAAIAFgTIgqgXg");
	this.shape_7.setTransform(249.925,55.475);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFCC").s().p("ABUB7IAJiXIgmAAIgXClIhTgOIAIiXIg0AAIAOClIhhgMIgSj1IBdgQIADAqIBcgqIAsApIBbgpIBGBBIgdDQg");
	this.shape_8.setTransform(213.575,55.475);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFCC").s().p("AhCCYIgehMIAEhDIghAAIgUhoIA8AJIAGhOIBdgOIgIBpIAwAHIAABLIg2AAIgEA0IAiAjIBQgcIAkBIIh+Ang");
	this.shape_9.setTransform(155.55,51.35);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFCC").s().p("AAjBfIhdAqIhGhAIAdjRIBUALIgJCaIA2AAIgGh6IBgANIAJDJIhcAQg");
	this.shape_10.setTransform(124.25,55.425);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFCC").s().p("AhjBvIgjhUIAQh3IB3gsIB2AsIAQB3IgjBUIhjAagAgtgjIAABAIAtAbIA0gdIgEg4Igwgcg");
	this.shape_11.setTransform(93.925,55.475);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFCC").s().p("AgQCpIABAKIhigNIgZlYIBgAUIAFBFIARgGICOAsIARB3IgkBUIhZAbgAgfgJIAIBcIAbAIIAmggIgIg7IgwgQg");
	this.shape_12.setTransform(62.65,51.35);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFCC").s().p("AAvBiIhYASIgPA/IhnAAIBwllIBwAZIBfFFIhkAHgAgaATIA4gOIgZhJg");
	this.shape_13.setTransform(30.2,51.35);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFCC").s().p("AgCB8IhQgYIgghMIAOhrICAgoIBVAeIgVBtIh4AAIAiAdIBbAMIASBDgAgbgwIgEATIBWAAIAFgRIgmgVg");
	this.shape_14.setTransform(240.075,52.825);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFCC").s().p("ABMBuIAHiHIgiAAIgUCVIhLgOIAIiHIgwAAIANCVIhYgMIgQjcIBUgPIADAmIBTgmIAnAmIBTgmIA/A7IgbC8g");
	this.shape_15.setTransform(207.025,52.825);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFCC").s().p("Ag7CJIgchEIAEg9IgeAAIgSheIA2AIIAGhHIBUgLIgIBeIArAHIAABDIgwAAIgDAvIAeAgIBJgZIAgBAIhyAjg");
	this.shape_16.setTransform(154.075,49.1);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFCC").s().p("AAfBWIhTAmIg/g7IAai8IBMAKIgICLIAxAAIgGhuIBXAMIAHC1IhTAPg");
	this.shape_17.setTransform(125.55,52.775);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFCC").s().p("AhZBkIgghMIAOhrIBsgoIBqAoIAPBrIggBMIhZAYgAgpgfIAAA5IApAZIAvgbIgEgyIgrgag");
	this.shape_18.setTransform(97.9,52.825);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFCC").s().p("AgPCYIABAJIhXgLIgXk2IBWARIAFA/IAPgGICBAoIAOBsIggBLIhQAYgAgcgIIAHBTIAYAHIAjgdIgHg1IgrgOg");
	this.shape_19.setTransform(69.375,49.1);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFCC").s().p("AArBYIhQARIgOA4IhcAAIBklBIBmAWIBVElIhaAGgAgXARIAygMIgWhCg");
	this.shape_20.setTransform(39.825,49.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7}]},1).to({state:[{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14}]},1).wait(1));

	// Layer_1
	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#3A9BFC").s().p("AIKHnI3QAAQofALhikAQhjj/BvjzQBwjzIFAMIXQAAQKwAOBUADQBUADCABYQCABXATD3QAUD2i1CYQiiCIqLAAQhMAAhRgCg");
	this.shape_21.setTransform(139.492,48.9624);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#6666FF").s().p("AIKHnI3QAAQofALhikAQhjj/BvjzQBwjzIFAMIXQAAQKwAOBUADQBUADCABYQCABXATD3QAUD2i1CYQiiCIqLAAQhMAAhRgCg");
	this.shape_22.setTransform(139.492,48.9624);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#6666FF").s().p("AHdGMI1QAAQnwAJhajQQhbjPBmjFQBmjGHZAJIVQAAQJ1AMBNADQBMACB1BHQB1BHASDJQASDHilB8QiTBupTAAIiRgBg");
	this.shape_23.setTransform(139.5307,48.9794);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_21}]}).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-26,0.1,331,97.80000000000001);


(lib.cover = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F18942").s().p("AgqDhQgfAAgHgBQgFgCgGgGQgFgGgFgIIgIgOIgDgGIAAhWIACAAIAGAAIAGAAIAFAAIATgBIAaAAQAMABADABIAAAHIAAAQIAAAQQABAHACABIAJABIAOAAIAKAAIAGgBIAHAAIAHAAIADAAIAAh4IhsABIgZgVIgBgDIAAgGIAAgGIABgEIAAgEIAAgCIgBAAIAAifIAAgQIAXgaIATAAIBCgCQAnAAAgACQAhABAFAFQABAEABALIACAaIAAAXIgBAFIgBAEIgBABIgDAAIgCAAIgEAAIgWABIgZABIgeAAIgiAAQgOAAAAABIAABeIBuAAIACAAIAMAMIAKAJIgBAKIAAABIAAAFIAAACIAAB0IgBBYIAAAKIgTAQIgBAAIg/ABIhDAAg");
	this.shape.setTransform(1628.875,1027.225);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F18942").s().p("AAADhIhCgBIgTgBIgXgZIAAgQIAAigIABAAIAAgCIgBgEIAAgDIAAgGIAAgHIABgCIAZgVIBrAAIAAh4IgCABIgHAAIgHAAIgHgCIgJAAIgOAAIgKABIgCAIIAAAQIAAAQIAAAHQgDACgNAAIgZABIgTgBIgFAAIgGgBIgGAAIgCAAIAAhWIADgGIAIgNQAEgIAGgGQAGgHAFgBQAHgBAfAAIBDAAIA+AAIACABIATAQIAAAJIABBYIAAB0IAAACIAAAGIAAABIAAAJIgJAJIgMAMIgCAAIhuAAIAABeQAAAEASABQASABAZAAIAvgCIAdgBIAAALIAAAXIgCAZQgBAMgCADQgEAFghACIg0ABIgTAAg");
	this.shape_1.setTransform(1605.325,1027.2438);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F18942").s().p("AhQDgIgXgaIAAh2IgBicIABh5IAAgJIATgQIACAAIAIAAIA7gBIA4AAQAZAAAGABQAGABAFADIAJAHIAGAGIACADIAFBEIAAAaIgBDdIABAAIgBAeIgBAnQgBASgCAFIgGAIIgHAHQgFAEgCAAgAgUiKIAAEWQAAAIAHgBQAHAAAIgDQALgEAIAAQABAAAAAAQABAAAAAAQAAgBAAAAQAAgBAAgBIAAgIIgBgIIAAgFIAAgBIAAAAIAAAAIgBjxIAAgLQgBgFgCAAQgPgDgLAAQgMAAAAAHg");
	this.shape_2.setTransform(1582.575,1026.9625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F18942").s().p("AAADhIhCgBIgTgBIgXgZIAAgQIAAigIABAAIAAgCIgBgEIAAgDIAAgGIAAgHIABgCIAZgVIBrAAIAAh4IgCABIgHAAIgHAAIgHgCIgJAAIgOAAIgKABIgCAIIAAAQIAAAQIAAAHQgDACgNAAIgZABIgTgBIgFAAIgGgBIgGAAIgCAAIAAhWIADgGIAIgNQAEgIAGgGQAGgHAFgBQAHgBAfAAIBDAAIA+AAIACABIATAQIAAAJIABBYIAAB0IAAACIAAAGIAAABIAAAJIgJAJIgMAMIgCAAIhuAAIAABeQAAAEASABQASABAZAAIAvgCIAdgBIAAALIAAAXIgCAZQgBAMgCADQgEAFghACIg0ABIgTAAg");
	this.shape_3.setTransform(1559.875,1027.2438);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F18942").s().p("AAUDiIg0gBIgHAAQgDABgCgBIgJAAIAAgBIgSABIgJABIgMgBIgIgBIgCAAIgEABQAAAAgBgBQAAAAAAAAQgBAAAAgBQAAAAAAgBIAAggIgChLIgChSIgBg1IgBgvIABhCIABg8QABgYACgEQADgCAhgBIBKgBIBLABQAhACACABIACAMIABATIgBALIgCAHIgBACIABAEIACANIACAOIgBAIQgCABgXAAIgzACIgrABIgTAAIAAAdIAABEIAHAAIAjgBIAiAAQAPAAAAACIABAFIgBALIAAAKIgBAFIgBACQAAABAAAAQAAABAAAAQAAABAAAAQABABAAAAIABAEIAAAHQAAABgBAAQAAABAAAAQAAABgBAAQAAABAAAAQgBAAAAABQAAAAAAABQAAAAAAABQAAABAAAAIABAIIACAEQABABAAAAQAAABAAAAQAAAAAAABQAAAAgBABIgDACIgEABIgOABIgfAAIgggBIgHAAIgBBmIALAAIAzgBIAwAAQATAAABABIABAGIgBALIgBAKIAAAGIgBADIAAADQABAAAAABQAAAAAAABQAAAAAAABQAAABAAAAIAAAHQAAABAAAAQAAABAAABQAAAAgBAAQAAABgBAAQgBABABAEIABAHIACAFQABAAAAABQAAAAAAABQAAAAAAAAQAAABgBAAIgDADIgEAAIgaABIg0AAg");
	this.shape_4.setTransform(805.125,1027.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F18942").s().p("AAUDiIg0gBIgHAAQgDABgCgBIgJAAIAAgBIgSABIgJABIgMgBIgIgBIgCAAIgEABQAAAAgBgBQAAAAAAAAQgBAAAAgBQAAAAAAgBIAAggIgChLIgChSIgBg1IgBgvIABhCIABg8QABgYACgEQADgCAhgBIBKgBIBLABQAhACACABIACAMIABATIgBALIgCAHIgBACIABAEIACANIACAOIgBAIQgCABgXAAIgzACIgrABIgTAAIAAAdIAABEIAHAAIAjgBIAiAAQAPAAAAACIABAFIgBALIAAAKIgBAFIgBACQAAABAAAAQAAABAAAAQAAABAAAAQAAABABAAIABAEIAAAHQAAABgBAAQAAABAAAAQAAABgBAAQAAABAAAAQgBAAAAABQAAAAAAABQAAAAAAABQAAABAAAAIABAIIACAEQABABAAAAQAAABAAAAQAAAAAAABQAAAAgBABIgDACIgEABIgOABIgfAAIgggBIgHAAIgBBmIALAAIAzgBIAwAAQATAAABABIABAGIgBALIgBAKIAAAGIgBADIAAADQAAAAABABQAAAAAAABQAAAAAAABQAAABAAAAIAAAHQAAABAAAAQAAABAAABQgBAAAAAAQAAABgBAAQgBABABAEIABAHIACAFQABAAAAABQAAAAAAABQAAAAAAAAQAAABgBAAIgDADIgEAAIgaABIg0AAg");
	this.shape_5.setTransform(781.225,1027.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F18942").s().p("AATDhQgEgCgGABIgOABIgJABQgFAAgFgCIgFgBIgDABIgDAAQgBAAAAAAQgBAAAAAAQAAgBAAAAQAAgBAAAAIgCgWIgEgzIgBg2IABhKIgFgRIgEgIIAAAAIgFgRIgPgtIgVg/IgRg5QgIgYABgDIACgDQADgCAFgCQAEgCAFgBQALAAASABIAkABIABAAIACABIABACIADAEIACADIAGAPIAJAdIAJAhIAJgcIAKgkQAEgPACgCIACgDIADgEIAEgDIAlABIAcABIAMABIAHAAQAAADgHAaIgTA8IgVBCIgQAuIgFAOIgEAIIgEAPIgBAWIAAAFIAAATIAAAAIABBPIACA8IAAATIgDACIgHACIgIACIgHgBg");
	this.shape_6.setTransform(756.9499,1027.425);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F18942").s().p("AAyDhIgJgBIgCAAIgEABQAAAAgBgBQAAAAAAAAQAAAAgBgBQAAAAAAgBIAAgdIgChEIgBhOIgfgBIgbAAIAAB3IAAA3IgFADIgIACQgFACgDgCQgEgCgHABIgOABIgJABIgMgBIgIgBIgCAAIgEABQAAAAgBgBQAAAAAAAAQgBAAAAgBQAAAAAAgBIgBggIgBhLIgChSIgCg1IAAgvIAAhCIACg8QABgaABgDIAHgBIAMAAIAGAAQAWgCAhAAIABABIABABIACAFIABADIABASIAAAjIAAAjIAAAUIAAAAIAABNIA3gBIAAgyIAAg+IACg2QABgWABgCQACgCARgBIArgBIARAAIAAABIACAAIAAABIACAGIABACQABACABAPIAAAgIgBAjIAAAEIAAAUIAAAAIAABSIAABsIgBBgIAAApQAAABAAAAQgBAAAAABQgBAAAAAAQgBABgBAAIgJACQgEACgEgCQgDgCgHABIgPABIgJABIgLgBg");
	this.shape_7.setTransform(715.3125,1027.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F18942").s().p("AA+DiQgCgCgFgXIgOg6IhTAAIgNA5QgGAWgCACQgEACgGgBIgPgDQgKgDgHgBQgIABgEACIgFACQAAAAgBAAQAAAAAAgBQgBAAAAAAQAAAAAAgBIgCgDIgCgDQAAgBAAAAQgBAAAAAAQAAgBgBAAQAAAAgBAAQAAAAAAAAQAAAAAAAAQgBAAAAgBQAAAAAAAAIAAgEIAAgFIABgEIAAgCIAIgrIAPhjIAQhiIAIguIACgIIAEgJQACgEADgRIAHgnIAHgmIAEgUQACgBAPgCIAjgBQASgBAPACQAPABACACIAPBGIAdCRIAdCQIANBAIAAABIgBAEIgCAGIgFAEQgDACgEABIgIACIgFABIgDACIgCACQgDACgIABIgQACQgIAAgDgDgAgIgTIgSBVIAyAAIgShVIgHgkg");
	this.shape_8.setTransform(689.2625,1027.0688);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#F18942").s().p("AhiDfIgJgBIgCABIgEAAQAAAAgBAAQAAAAAAAAQgBgBAAAAQAAgBAAAAIAAggIgChMIgChSIgBg1IgBguIABhCIABg8QABgaABgDIADgBIAHAAIAOAAIAYABQAOABASAAIAAABIACAAIAAACIACAEIACADIABAPIAAAeIAAAiIAAAFIgBAAIAAATIAAABIAAAVIA4iJIAFABIAMABIANABIAHACIAFAAIAGgBIAKgBIAHAAIALADIAJACIAEABIAIADIgMAYIgdA+IgmBQIAUBDIAYBZIAWBOIAIAhIgHACIgCAAIgFgBIgGgBIgGAAIgJgBIgHgCIgEABIgJABIgPACIgQABIgGAAIgmiYIgSAkIgBBPIAAAhIgEADIgJACQgEABgEgBQgDgCgIABIgOABIgJABIgLgCg");
	this.shape_9.setTransform(662.825,1027.4167);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#F18942").s().p("AAqDiIgJgDIgEgCIAAgHQgKgXgUhCIgbhPIAAB4IgBA3IgEACIgIADQgFAAgDgBQgEgBgHAAIgOABIgJABIgMgBQgGgCgCABIgCAAIgEABQgBAAAAAAQAAgBgBAAQAAAAAAgBQAAAAAAgBIgBggIgBhLIgChTIgCg1IAAguIAAhCIABg8QABgZACgEQAAgBAGABIANgBIAGAAIA3gCIABABIABABIABAEIAAABIACADIAAAEIA4CyIAAhKIAAgUIAAgkIAAgjIABgRIABgDIACgFIABgBIABgBIA2ACIAHAAIAMABQAGgBABABQABAEABAZIACA8IAABCIgBAuIgBA1IgCBTIgCBLIAAAgQAAABAAAAQAAABgBAAQAAAAAAABQgBAAAAAAIgEgBIgCAAQgDgBgFACIgMABIgJgBIgOgBQgIAAgDABIgFABIgDAAg");
	this.shape_10.setTransform(620.875,1027.1083);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#F18942").s().p("AA+DiQgCgCgFgXIgOg6IhTAAIgNA5QgGAWgCACQgEACgGgBIgPgDQgKgDgHgBQgIABgEACIgFACQAAAAgBAAQAAAAAAgBQgBAAAAAAQAAAAAAgBIgCgDIgCgDQAAgBAAAAQgBAAAAAAQAAgBgBAAQAAAAgBAAQAAAAAAAAQAAAAAAAAQAAAAgBgBQAAAAAAAAIAAgEIAAgFIABgEIAAgCIAIgrIAPhjIAQhiIAIguIACgIIAEgJQACgEADgRIAHgnIAHgmIAEgUQACgBAPgCIAjgBQASgBAPACQAPABACACIAPBGIAdCRIAdCQIANBAIAAABIgBAEIgCAGIgFAEQgDACgEABIgIACIgFABIgDACIgCACQgDACgIABIgQACQgIAAgDgDgAgIgTIgSBVIAyAAIgShVIgHgkg");
	this.shape_11.setTransform(594.8125,1027.0688);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#F18942").s().p("AAyDhIgJgBIgCAAIgEABQAAAAAAgBQgBAAAAAAQAAAAAAgBQgBAAAAgBIAAgdIgChEIgBhOIgfgBIgbAAIAAB3IAAA3IgFADIgIACQgFACgDgCQgEgCgHABIgOABIgJABIgMgBIgIgBIgCAAIgEABQgBAAAAgBQAAAAAAAAQgBAAAAgBQAAAAAAgBIgBggIgBhLIgChSIgCg1IAAgvIAAhCIACg8QABgaABgDIAHgBIAMAAIAGAAQAWgCAhAAIABABIABABIACAFIABADIABASIAAAjIAAAjIAAAUIAAAAIAABNIA3gBIAAgyIAAg+IACg2QABgWABgCQACgCARgBIArgBIARAAIAAABIACAAIAAABIACAGIABACQABACABAPIAAAgIgBAjIAAAEIAAAUIAAAAIAABSIAABsIgBBgIAAApQAAABAAAAQgBAAAAABQgBAAAAAAQgBABgBAAIgJACQgEACgEgCQgDgCgHABIgPABIgJABIgLgBg");
	this.shape_12.setTransform(568.7625,1027.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#F18942").s().p("AgsDfIgtAAIgXgZIAAh3IAAiaIABh5IAAgKIASgQIACAAIBAgBIBFAAQAgAAAHABQAGABAFALQAGAKAFANIAHAXIADAJIAAAvIgCAAIgFAAIgHAAIgFAAQgGACgNAAIgZAAIgQgDIAAgEIAAgMIgBgMIgBgFIgLgBIgQgBIgLABIgGABIgHAAIgHAAIgDAAIAAEaQAAAFAGACQAFABAIgBIAPgEQANgDAIAAQAAAAABAAQAAAAAAgBQAAAAABAAQAAgBAAAAIAAgHIgBgIIgBgEIAAgEQAAAAABAAQAAAAAAgBQABAAAAAAQABAAAAAAIAGAAIAEABQAGABAGgBIAKgCIAKgBIASAAIARABIAHAAIAAAIIAAATIgCAVQgBAKgCADIgHALIgNARIgNAQQgGAFgCABg");
	this.shape_13.setTransform(544.6625,1027.35);

	this.instance = new lib.portfoliofont("synched",0);
	this.instance.setTransform(1092.3,766,0.8123,0.8123,0,0,0,671.5,276.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(515.2,538.6,1154.8999999999999,524.9999999999999);


// stage content:
(lib.portfolio2025 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	this.actionFrames = [0,11,21,31,41,51,61,71];
	// timeline functions:
	this.frame_0 = function() {
		this.clearAllSoundStreams();
		 
		/* Stop at This Frame
		The  timeline will stop/pause at the frame where you insert this code.
		Can also be used to stop/pause the timeline of movieclips.
		*/
		
		this.stop();
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.home_btn.addEventListener("click", fl_ClickToGoToAndStopAtFrame_7.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_7()
		{
			this.gotoAndStop(0);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.aboutme_btn.addEventListener("click", fl_ClickToGoToAndStopAtFrame_8.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_8()
		{
			this.gotoAndStop(11);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.characterdesign_btn.addEventListener("click", fl_ClickToGoToAndStopAtFrame_9.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_9()
		{
			this.gotoAndStop(21);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.illustration_btn.addEventListener("click", fl_ClickToGoToAndStopAtFrame_14.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_14()
		{
			this.gotoAndStop(51);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.animatic_btn.addEventListener("click", fl_ClickToGoToAndStopAtFrame_15.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_15()
		{
			this.gotoAndStop(61);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.contactme_btn.addEventListener("click", fl_ClickToGoToAndStopAtFrame_16.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_16()
		{
			this.gotoAndStop(71);
		}
	}
	this.frame_11 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.home_btn1.addEventListener("click", fl_ClickToGoToAndStopAtFrame_17.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_17()
		{
			this.gotoAndStop(0);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.aboutme_btn1.addEventListener("click", fl_ClickToGoToAndStopAtFrame_18.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_18()
		{
			this.gotoAndStop(11);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.characterdesign_btn1.addEventListener("click", fl_ClickToGoToAndStopAtFrame_19.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_19()
		{
			this.gotoAndStop(21);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.illustration_btn1.addEventListener("click", fl_ClickToGoToAndStopAtFrame_20.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_20()
		{
			this.gotoAndStop(51);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.animatic_btn1.addEventListener("click", fl_ClickToGoToAndStopAtFrame_21.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_21()
		{
			this.gotoAndStop(61);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.contactme_btn1.addEventListener("click", fl_ClickToGoToAndStopAtFrame_22.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_22()
		{
			this.gotoAndStop(71);
		}
	}
	this.frame_21 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.home_btn2.addEventListener("click", fl_ClickToGoToAndStopAtFrame_23.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_23()
		{
			this.gotoAndStop(0);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.aboutme_btn2.addEventListener("click", fl_ClickToGoToAndStopAtFrame_24.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_24()
		{
			this.gotoAndStop(11);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.characterdesign_btn2.addEventListener("click", fl_ClickToGoToAndStopAtFrame_25.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_25()
		{
			this.gotoAndStop(21);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.illustration_btn2.addEventListener("click", fl_ClickToGoToAndStopAtFrame_26.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_26()
		{
			this.gotoAndStop(51);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.animatic_btn2.addEventListener("click", fl_ClickToGoToAndStopAtFrame_27.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_27()
		{
			this.gotoAndStop(61);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.contactme_btn2.addEventListener("click", fl_ClickToGoToAndStopAtFrame_28.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_28()
		{
			this.gotoAndStop(71);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.next_btn.addEventListener("click", fl_ClickToGoToAndStopAtFrame_59.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_59()
		{
			this.gotoAndStop(31);
		}
	}
	this.frame_31 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.home_btn3.addEventListener("click", fl_ClickToGoToAndStopAtFrame_29.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_29()
		{
			this.gotoAndStop(0);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.aboutme_btn3.addEventListener("click", fl_ClickToGoToAndStopAtFrame_30.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_30()
		{
			this.gotoAndStop(11);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.characterdesign_btn3.addEventListener("click", fl_ClickToGoToAndStopAtFrame_31.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_31()
		{
			this.gotoAndStop(21);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.illustration_btn3.addEventListener("click", fl_ClickToGoToAndStopAtFrame_32.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_32()
		{
			this.gotoAndStop(51);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.animatic_btn3.addEventListener("click", fl_ClickToGoToAndStopAtFrame_33.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_33()
		{
			this.gotoAndStop(61);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.contactme_btn3.addEventListener("click", fl_ClickToGoToAndStopAtFrame_34.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_34()
		{
			this.gotoAndStop(71);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.next_btn2.addEventListener("click", fl_ClickToGoToAndStopAtFrame_60.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_60()
		{
			this.gotoAndStop(41);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.back_btn.addEventListener("click", fl_ClickToGoToAndStopAtFrame_61.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_61()
		{
			this.gotoAndStop(21);
		}
	}
	this.frame_41 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.home_btn4.addEventListener("click", fl_ClickToGoToAndStopAtFrame_35.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_35()
		{
			this.gotoAndStop(0);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.aboutme_btn4.addEventListener("click", fl_ClickToGoToAndStopAtFrame_36.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_36()
		{
			this.gotoAndStop(11);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.illustration_btn4.addEventListener("click", fl_ClickToGoToAndStopAtFrame_37.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_37()
		{
			this.gotoAndStop(51);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.characterdesign_btn4.addEventListener("click", fl_ClickToGoToAndStopAtFrame_38.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_38()
		{
			this.gotoAndStop(21);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.animatic_btn4.addEventListener("click", fl_ClickToGoToAndStopAtFrame_39.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_39()
		{
			this.gotoAndStop(61);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.contactme_btn4.addEventListener("click", fl_ClickToGoToAndStopAtFrame_40.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_40()
		{
			this.gotoAndStop(71);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.back_btn2.addEventListener("click", fl_ClickToGoToAndStopAtFrame_62.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_62()
		{
			this.gotoAndStop(31);
		}
	}
	this.frame_51 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.home_btn5.addEventListener("click", fl_ClickToGoToAndStopAtFrame_41.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_41()
		{
			this.gotoAndStop(0);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.aboutme_btn5.addEventListener("click", fl_ClickToGoToAndStopAtFrame_42.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_42()
		{
			this.gotoAndStop(11);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.characterdesign_btn5.addEventListener("click", fl_ClickToGoToAndStopAtFrame_43.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_43()
		{
			this.gotoAndStop(21);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.illustration_btn5.addEventListener("click", fl_ClickToGoToAndStopAtFrame_44.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_44()
		{
			this.gotoAndStop(51);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.animatic_btn5.addEventListener("click", fl_ClickToGoToAndStopAtFrame_45.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_45()
		{
			this.gotoAndStop(61);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.contactme_btn5.addEventListener("click", fl_ClickToGoToAndStopAtFrame_46.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_46()
		{
			this.gotoAndStop(71);
		}
	}
	this.frame_61 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.home_btn6.addEventListener("click", fl_ClickToGoToAndStopAtFrame_47.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_47()
		{
			this.gotoAndStop(0);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.aboutme_btn6.addEventListener("click", fl_ClickToGoToAndStopAtFrame_48.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_48()
		{
			this.gotoAndStop(11);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.characterdesign_btn6.addEventListener("click", fl_ClickToGoToAndStopAtFrame_49.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_49()
		{
			this.gotoAndStop(21);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.illustration_btn6.addEventListener("click", fl_ClickToGoToAndStopAtFrame_50.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_50()
		{
			this.gotoAndStop(51);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.animatic_btn6.addEventListener("click", fl_ClickToGoToAndStopAtFrame_51.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_51()
		{
			this.gotoAndStop(61);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.contactme_btn6.addEventListener("click", fl_ClickToGoToAndStopAtFrame_52.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_52()
		{
			this.gotoAndStop(71);
		}
	}
	this.frame_71 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.home_btn7.addEventListener("click", fl_ClickToGoToAndStopAtFrame_53.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_53()
		{
			this.gotoAndStop(0);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.aboutme_btn7.addEventListener("click", fl_ClickToGoToAndStopAtFrame_54.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_54()
		{
			this.gotoAndStop(11);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.characterdesign_btn7.addEventListener("click", fl_ClickToGoToAndStopAtFrame_55.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_55()
		{
			this.gotoAndStop(21);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.illustration_btn7.addEventListener("click", fl_ClickToGoToAndStopAtFrame_56.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_56()
		{
			this.gotoAndStop(51);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.animatic_btn7.addEventListener("click", fl_ClickToGoToAndStopAtFrame_57.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_57()
		{
			this.gotoAndStop(61);
		}
		
		
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.contactme_btn7.addEventListener("click", fl_ClickToGoToAndStopAtFrame_58.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_58()
		{
			this.gotoAndStop(71);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(11).call(this.frame_11).wait(10).call(this.frame_21).wait(10).call(this.frame_31).wait(10).call(this.frame_41).wait(10).call(this.frame_51).wait(10).call(this.frame_61).wait(10).call(this.frame_71).wait(9));

	// button_layer
	this.contactme_btn = new lib.contactmebtn();
	this.contactme_btn.name = "contactme_btn";
	this.contactme_btn.setTransform(1722.6,136.65,1,1,0,0,0,148.1,34.9);
	new cjs.ButtonHelper(this.contactme_btn, 0, 1, 2);

	this.animatic_btn = new lib.animaticbtn();
	this.animatic_btn.name = "animatic_btn";
	this.animatic_btn.setTransform(1390.8,137.7,1,1,0,0,0,118,33.2);
	new cjs.ButtonHelper(this.animatic_btn, 0, 1, 2);

	this.illustration_btn = new lib.illustrationbtn();
	this.illustration_btn.name = "illustration_btn";
	this.illustration_btn.setTransform(1078.85,137.85,1,1,0,0,0,166.2,33.5);
	new cjs.ButtonHelper(this.illustration_btn, 0, 1, 2);

	this.characterdesign_btn = new lib.characterdesignbtn();
	this.characterdesign_btn.name = "characterdesign_btn";
	this.characterdesign_btn.setTransform(589.8,141.4,0.6852,0.6852,0,0,0,117.9,48.8);
	new cjs.ButtonHelper(this.characterdesign_btn, 0, 1, 2);

	this.aboutme_btn = new lib.aboutmebtn();
	this.aboutme_btn.name = "aboutme_btn";
	this.aboutme_btn.setTransform(271.15,106.9,0.6866,0.7095,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.aboutme_btn, 0, 1, 2);

	this.home_btn = new lib.homebtn();
	this.home_btn.name = "home_btn";
	this.home_btn.setTransform(143.6,143.65,0.647,0.647,0,0,0,118,48.9);
	new cjs.ButtonHelper(this.home_btn, 0, 1, 2);

	this.contactme_btn1 = new lib.contactmebtn();
	this.contactme_btn1.name = "contactme_btn1";
	this.contactme_btn1.setTransform(1722.6,136.65,1,1,0,0,0,148.1,34.9);
	new cjs.ButtonHelper(this.contactme_btn1, 0, 1, 2);

	this.animatic_btn1 = new lib.animaticbtn();
	this.animatic_btn1.name = "animatic_btn1";
	this.animatic_btn1.setTransform(1390.8,137.7,1,1,0,0,0,118,33.2);
	new cjs.ButtonHelper(this.animatic_btn1, 0, 1, 2);

	this.illustration_btn1 = new lib.illustrationbtn();
	this.illustration_btn1.name = "illustration_btn1";
	this.illustration_btn1.setTransform(1078.85,137.85,1,1,0,0,0,166.2,33.5);
	new cjs.ButtonHelper(this.illustration_btn1, 0, 1, 2);

	this.characterdesign_btn1 = new lib.characterdesignbtn();
	this.characterdesign_btn1.name = "characterdesign_btn1";
	this.characterdesign_btn1.setTransform(589.8,141.4,0.6852,0.6852,0,0,0,117.9,48.8);
	new cjs.ButtonHelper(this.characterdesign_btn1, 0, 1, 2);

	this.aboutme_btn1 = new lib.aboutmebtn();
	this.aboutme_btn1.name = "aboutme_btn1";
	this.aboutme_btn1.setTransform(271.15,106.9,0.6866,0.7095,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.aboutme_btn1, 0, 1, 2);

	this.home_btn1 = new lib.homebtn();
	this.home_btn1.name = "home_btn1";
	this.home_btn1.setTransform(143.6,143.65,0.647,0.647,0,0,0,118,48.9);
	new cjs.ButtonHelper(this.home_btn1, 0, 1, 2);

	this.contactme_btn2 = new lib.contactmebtn();
	this.contactme_btn2.name = "contactme_btn2";
	this.contactme_btn2.setTransform(1722.6,136.65,1,1,0,0,0,148.1,34.9);
	new cjs.ButtonHelper(this.contactme_btn2, 0, 1, 2);

	this.animatic_btn2 = new lib.animaticbtn();
	this.animatic_btn2.name = "animatic_btn2";
	this.animatic_btn2.setTransform(1390.8,137.7,1,1,0,0,0,118,33.2);
	new cjs.ButtonHelper(this.animatic_btn2, 0, 1, 2);

	this.illustration_btn2 = new lib.illustrationbtn();
	this.illustration_btn2.name = "illustration_btn2";
	this.illustration_btn2.setTransform(1078.85,137.85,1,1,0,0,0,166.2,33.5);
	new cjs.ButtonHelper(this.illustration_btn2, 0, 1, 2);

	this.characterdesign_btn2 = new lib.characterdesignbtn();
	this.characterdesign_btn2.name = "characterdesign_btn2";
	this.characterdesign_btn2.setTransform(589.8,141.4,0.6852,0.6852,0,0,0,117.9,48.8);
	new cjs.ButtonHelper(this.characterdesign_btn2, 0, 1, 2);

	this.aboutme_btn2 = new lib.aboutmebtn();
	this.aboutme_btn2.name = "aboutme_btn2";
	this.aboutme_btn2.setTransform(271.15,106.9,0.6866,0.7095,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.aboutme_btn2, 0, 1, 2);

	this.home_btn2 = new lib.homebtn();
	this.home_btn2.name = "home_btn2";
	this.home_btn2.setTransform(143.6,143.65,0.647,0.647,0,0,0,118,48.9);
	new cjs.ButtonHelper(this.home_btn2, 0, 1, 2);

	this.contactme_btn3 = new lib.contactmebtn();
	this.contactme_btn3.name = "contactme_btn3";
	this.contactme_btn3.setTransform(1722.6,136.65,1,1,0,0,0,148.1,34.9);
	new cjs.ButtonHelper(this.contactme_btn3, 0, 1, 2);

	this.animatic_btn3 = new lib.animaticbtn();
	this.animatic_btn3.name = "animatic_btn3";
	this.animatic_btn3.setTransform(1390.8,137.7,1,1,0,0,0,118,33.2);
	new cjs.ButtonHelper(this.animatic_btn3, 0, 1, 2);

	this.illustration_btn3 = new lib.illustrationbtn();
	this.illustration_btn3.name = "illustration_btn3";
	this.illustration_btn3.setTransform(1078.85,137.85,1,1,0,0,0,166.2,33.5);
	new cjs.ButtonHelper(this.illustration_btn3, 0, 1, 2);

	this.characterdesign_btn3 = new lib.characterdesignbtn();
	this.characterdesign_btn3.name = "characterdesign_btn3";
	this.characterdesign_btn3.setTransform(589.8,141.4,0.6852,0.6852,0,0,0,117.9,48.8);
	new cjs.ButtonHelper(this.characterdesign_btn3, 0, 1, 2);

	this.aboutme_btn3 = new lib.aboutmebtn();
	this.aboutme_btn3.name = "aboutme_btn3";
	this.aboutme_btn3.setTransform(271.15,106.9,0.6866,0.7095,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.aboutme_btn3, 0, 1, 2);

	this.home_btn3 = new lib.homebtn();
	this.home_btn3.name = "home_btn3";
	this.home_btn3.setTransform(143.6,143.65,0.647,0.647,0,0,0,118,48.9);
	new cjs.ButtonHelper(this.home_btn3, 0, 1, 2);

	this.contactme_btn4 = new lib.contactmebtn();
	this.contactme_btn4.name = "contactme_btn4";
	this.contactme_btn4.setTransform(1722.6,136.65,1,1,0,0,0,148.1,34.9);
	new cjs.ButtonHelper(this.contactme_btn4, 0, 1, 2);

	this.animatic_btn4 = new lib.animaticbtn();
	this.animatic_btn4.name = "animatic_btn4";
	this.animatic_btn4.setTransform(1390.8,137.7,1,1,0,0,0,118,33.2);
	new cjs.ButtonHelper(this.animatic_btn4, 0, 1, 2);

	this.illustration_btn4 = new lib.illustrationbtn();
	this.illustration_btn4.name = "illustration_btn4";
	this.illustration_btn4.setTransform(1078.85,137.85,1,1,0,0,0,166.2,33.5);
	new cjs.ButtonHelper(this.illustration_btn4, 0, 1, 2);

	this.characterdesign_btn4 = new lib.characterdesignbtn();
	this.characterdesign_btn4.name = "characterdesign_btn4";
	this.characterdesign_btn4.setTransform(589.8,141.4,0.6852,0.6852,0,0,0,117.9,48.8);
	new cjs.ButtonHelper(this.characterdesign_btn4, 0, 1, 2);

	this.aboutme_btn4 = new lib.aboutmebtn();
	this.aboutme_btn4.name = "aboutme_btn4";
	this.aboutme_btn4.setTransform(271.15,106.9,0.6866,0.7095,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.aboutme_btn4, 0, 1, 2);

	this.home_btn4 = new lib.homebtn();
	this.home_btn4.name = "home_btn4";
	this.home_btn4.setTransform(143.6,143.65,0.647,0.647,0,0,0,118,48.9);
	new cjs.ButtonHelper(this.home_btn4, 0, 1, 2);

	this.contactme_btn5 = new lib.contactmebtn();
	this.contactme_btn5.name = "contactme_btn5";
	this.contactme_btn5.setTransform(1722.6,136.65,1,1,0,0,0,148.1,34.9);
	new cjs.ButtonHelper(this.contactme_btn5, 0, 1, 2);

	this.animatic_btn5 = new lib.animaticbtn();
	this.animatic_btn5.name = "animatic_btn5";
	this.animatic_btn5.setTransform(1390.8,137.7,1,1,0,0,0,118,33.2);
	new cjs.ButtonHelper(this.animatic_btn5, 0, 1, 2);

	this.illustration_btn5 = new lib.illustrationbtn();
	this.illustration_btn5.name = "illustration_btn5";
	this.illustration_btn5.setTransform(1078.85,137.85,1,1,0,0,0,166.2,33.5);
	new cjs.ButtonHelper(this.illustration_btn5, 0, 1, 2);

	this.characterdesign_btn5 = new lib.characterdesignbtn();
	this.characterdesign_btn5.name = "characterdesign_btn5";
	this.characterdesign_btn5.setTransform(589.8,141.4,0.6852,0.6852,0,0,0,117.9,48.8);
	new cjs.ButtonHelper(this.characterdesign_btn5, 0, 1, 2);

	this.aboutme_btn5 = new lib.aboutmebtn();
	this.aboutme_btn5.name = "aboutme_btn5";
	this.aboutme_btn5.setTransform(271.15,106.9,0.6866,0.7095,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.aboutme_btn5, 0, 1, 2);

	this.home_btn5 = new lib.homebtn();
	this.home_btn5.name = "home_btn5";
	this.home_btn5.setTransform(143.6,143.65,0.647,0.647,0,0,0,118,48.9);
	new cjs.ButtonHelper(this.home_btn5, 0, 1, 2);

	this.contactme_btn6 = new lib.contactmebtn();
	this.contactme_btn6.name = "contactme_btn6";
	this.contactme_btn6.setTransform(1722.6,136.65,1,1,0,0,0,148.1,34.9);
	new cjs.ButtonHelper(this.contactme_btn6, 0, 1, 2);

	this.animatic_btn6 = new lib.animaticbtn();
	this.animatic_btn6.name = "animatic_btn6";
	this.animatic_btn6.setTransform(1390.8,137.7,1,1,0,0,0,118,33.2);
	new cjs.ButtonHelper(this.animatic_btn6, 0, 1, 2);

	this.illustration_btn6 = new lib.illustrationbtn();
	this.illustration_btn6.name = "illustration_btn6";
	this.illustration_btn6.setTransform(1078.85,137.85,1,1,0,0,0,166.2,33.5);
	new cjs.ButtonHelper(this.illustration_btn6, 0, 1, 2);

	this.characterdesign_btn6 = new lib.characterdesignbtn();
	this.characterdesign_btn6.name = "characterdesign_btn6";
	this.characterdesign_btn6.setTransform(589.8,141.4,0.6852,0.6852,0,0,0,117.9,48.8);
	new cjs.ButtonHelper(this.characterdesign_btn6, 0, 1, 2);

	this.aboutme_btn6 = new lib.aboutmebtn();
	this.aboutme_btn6.name = "aboutme_btn6";
	this.aboutme_btn6.setTransform(271.15,106.9,0.6866,0.7095,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.aboutme_btn6, 0, 1, 2);

	this.home_btn6 = new lib.homebtn();
	this.home_btn6.name = "home_btn6";
	this.home_btn6.setTransform(143.6,143.65,0.647,0.647,0,0,0,118,48.9);
	new cjs.ButtonHelper(this.home_btn6, 0, 1, 2);

	this.contactme_btn7 = new lib.contactmebtn();
	this.contactme_btn7.name = "contactme_btn7";
	this.contactme_btn7.setTransform(1722.6,136.65,1,1,0,0,0,148.1,34.9);
	new cjs.ButtonHelper(this.contactme_btn7, 0, 1, 2);

	this.animatic_btn7 = new lib.animaticbtn();
	this.animatic_btn7.name = "animatic_btn7";
	this.animatic_btn7.setTransform(1390.8,137.7,1,1,0,0,0,118,33.2);
	new cjs.ButtonHelper(this.animatic_btn7, 0, 1, 2);

	this.illustration_btn7 = new lib.illustrationbtn();
	this.illustration_btn7.name = "illustration_btn7";
	this.illustration_btn7.setTransform(1078.85,137.85,1,1,0,0,0,166.2,33.5);
	new cjs.ButtonHelper(this.illustration_btn7, 0, 1, 2);

	this.characterdesign_btn7 = new lib.characterdesignbtn();
	this.characterdesign_btn7.name = "characterdesign_btn7";
	this.characterdesign_btn7.setTransform(589.8,141.4,0.6852,0.6852,0,0,0,117.9,48.8);
	new cjs.ButtonHelper(this.characterdesign_btn7, 0, 1, 2);

	this.aboutme_btn7 = new lib.aboutmebtn();
	this.aboutme_btn7.name = "aboutme_btn7";
	this.aboutme_btn7.setTransform(271.15,106.9,0.6866,0.7095,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.aboutme_btn7, 0, 1, 2);

	this.home_btn7 = new lib.homebtn();
	this.home_btn7.name = "home_btn7";
	this.home_btn7.setTransform(143.6,143.65,0.647,0.647,0,0,0,118,48.9);
	new cjs.ButtonHelper(this.home_btn7, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.home_btn},{t:this.aboutme_btn},{t:this.characterdesign_btn},{t:this.illustration_btn},{t:this.animatic_btn},{t:this.contactme_btn}]}).to({state:[{t:this.home_btn1},{t:this.aboutme_btn1},{t:this.characterdesign_btn1},{t:this.illustration_btn1},{t:this.animatic_btn1},{t:this.contactme_btn1}]},10).to({state:[{t:this.home_btn2},{t:this.aboutme_btn2},{t:this.characterdesign_btn2},{t:this.illustration_btn2},{t:this.animatic_btn2},{t:this.contactme_btn2}]},10).to({state:[{t:this.home_btn3},{t:this.aboutme_btn3},{t:this.characterdesign_btn3},{t:this.illustration_btn3},{t:this.animatic_btn3},{t:this.contactme_btn3}]},10).to({state:[{t:this.home_btn4},{t:this.aboutme_btn4},{t:this.characterdesign_btn4},{t:this.illustration_btn4},{t:this.animatic_btn4},{t:this.contactme_btn4}]},10).to({state:[{t:this.home_btn5},{t:this.aboutme_btn5},{t:this.characterdesign_btn5},{t:this.illustration_btn5},{t:this.animatic_btn5},{t:this.contactme_btn5}]},10).to({state:[{t:this.home_btn6},{t:this.aboutme_btn6},{t:this.characterdesign_btn6},{t:this.illustration_btn6},{t:this.animatic_btn6},{t:this.contactme_btn6}]},10).to({state:[{t:this.home_btn7},{t:this.aboutme_btn7},{t:this.characterdesign_btn7},{t:this.illustration_btn7},{t:this.animatic_btn7},{t:this.contactme_btn7}]},10).wait(10));

	// home_page
	this.instance = new lib.cover("synched",0);
	this.instance.setTransform(961.35,522.95,1,1,0,0,0,1104.2,737.6);

	this.instance_1 = new lib.Symbol2("synched",0);
	this.instance_1.setTransform(960,540,1,1,0,0,0,960,540);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[]},10).to({state:[]},68).wait(2));

	// text_about_me
	this.instance_2 = new lib.Bitmap10();
	this.instance_2.setTransform(1374,580,0.0924,0.091);

	this.instance_3 = new lib.Bitmap9();
	this.instance_3.setTransform(1489,578,0.0934,0.0934);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#0081FB").s().p("AAQC7IgqAAIgGAAIgFAAIgGAAIAAgBIgQABIgHAAIgKgBIgHgBIgBABIgDAAQgBAAAAAAQAAgBgBAAQAAAAAAAAQAAgBgBAAIAAgbIgBg+IgChEIgBgsIAAgmIAAg3IABgxIACgYQADgCAcgBIA9AAIA+ABQAbABACABIACAKIAAAPIgBAKIgBAFIgBADIABADIABAKIACAMIgBAHIgUABIgrABIgjAAIgQABIAAAYIAAA4IAGAAIAdAAIAcAAQAMAAABABIAAAFIAAAIIgBAJIAAAEIgBACIABACIAAAEIAAAGQAAAAAAABQAAAAAAABQgBAAAAAAQAAABAAAAQgBAAAAAAQAAABAAAAQAAABAAAAQAAABAAABIABAGIACAEQAAAAAAAAQAAABAAAAQAAAAAAABQAAAAAAAAIgDADIgDABIgMAAIgZAAIgbAAIgGAAIgBBUIAJgBIArAAIAnAAIARABIAAAFIAAAJIgBAIIAAAFIgBACIAAADIABADIAAAGIgBADIgBAEIABAGIACAEQAAAAAAABQABAAAAAAQAAABgBAAQAAAAAAABIgDACIgDABIgVAAIgsAAg");
	this.shape.setTransform(1552.15,538.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0081FB").s().p("AgwC6QgDgCgGAAIgMACIgHAAIgIgBQgDgBgCAAIgCAAIgDABQgBAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAIAAgaIgBg/IgChEIgBgsIAAgmIAAg3IABgyIACgYIAFAAIALAAIAUAAIACABICMADIADACIAGAEIAGAFIACAFIAAATIAAAuIAAAwIAAAXQAAADgCADIgFAGIgFAFIgCACIgDAAIgHABIgHABIgGAAIgMAAIAXBPIAVBOIAJAiIgGACIgCgBIgEAAIgFgBIgFAAIgHgBIgGgBIgEAAIgHABIgNABIgMABIgGABIgwjBIgGAAIABB5IABAxIAAAUIgDABIgGACIgHABIgFAAgAgehlIAAAUIADAAIAGAAIAHAAIAFAAIAJABIAIABIAGAAIAHgBIAFgBIABgEIAAgIIgBgIIAAgDQAAgBgIAAIgSAAIgSAAIgIgBIgEgBg");
	this.shape_1.setTransform(1528.6875,538.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#0081FB").s().p("AAzC8QgBgCgFgTIgLgxIhFAAIgLAwQgEASgCACQgDABgFAAIgMgDIgPgDQgGAAgEACIgEABIgCgBIgBgCIgCgDIgCgBQAAAAAAAAQAAAAAAgBQgBAAAAAAQAAAAAAgBIAAgDIAAgEIABgDIAAgCIAGgjIANhTIANhQIAGgnIACgGIAEgIIAEgRIAGggIAFggIAEgQQABgBANgBQAMgCAQAAQAPAAANABQAMABACACIAMA6IAZB4IAYB3IAKA1IAAABIgBADIgCAFIgDAEIgGACIgHABIgEABIgCACIgCACIgJACIgNACQgHAAgDgCgAgGgPIgPBGIApAAIgPhGIgFgeg");
	this.shape_2.setTransform(1503.7125,538.5188);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#0081FB").s().p("AAjC7IgBgCIgBgEIgCgCIghheQgBAAgCAJIgHAUIgKAiQgFARgGAOIgBABIgBABIgBAEIgBACIgBAAIgVAAIgBAAIgXgCIgFAAIgKAAIgGAAIgCgYIgBgyIAAg2IAAgnIABgsIAAhEIAAg+IAAgbQAAAAAAgBQABAAAAAAQAAAAAAgBQABAAAAAAIADABIACAAIADAAIAGgBIALgBIAHABIAMABIAJgBQADgBAEAAIAHACIADACIABAbIAAA/IAABOIATgdIAJgOIACgBIACAAIACABQABAAAJAOIAVAgIAChPIABhBIABgbIADgCIAHgCQAEAAADABIAJABIALgBIAIgBIALABIAGABIADAAIACAAIADgBQABAAAAAAQAAABAAAAQABAAAAAAQAAABAAAAIgBBWIgBB4IgCBvQgBAvgBAEIgGAAIgKAAIgFAAIgtACIgBAAg");
	this.shape_3.setTransform(1478.1125,538.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#0081FB").s().p("AAQC6QgDgCgGAAIgKACIgIAAIgIgBQgDgBgCAAIgCAAIgDABQAAAAgBAAQAAAAAAgBQAAAAAAAAQAAgBAAAAIgBgbIgBhBIgChEIgBgpQgBgmAAg8IhAAAIAAgQIABgDIABgHIAAgHIgBgGIgBgGIAAgKIABgJIAAgEIBDgBIAFAAIAKAAIAQAAIBlAAIAAACIAAAGIAAAGIAAAEIAAAGIABAFIgBAFIAAAIIgBALIAAALIAAAFIhBAAIAAAKIAAAQIABBaIABBxIAAAxIAAAUIgCABIgFACIgHABIgGAAg");
	this.shape_4.setTransform(1453.4,538.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#0081FB").s().p("AhMC6IgHgBIgBABIgEAAQAAAAAAAAQgBgBAAAAQAAAAAAAAQAAgBAAAAIgBgbIgBg+IgBhEIgCgsIAAgmIAAg3IACgxQAAgVABgDQADgCAbgBIA+AAIA+ABQAbABACABIACAKIAAAPIAAAKIgCAFIgBADIABADIABAKIACAMQAAAGgBABIgUABIgqABIgkAAIgQABIAAAYIAAA4IAGAAIAdAAIAcAAQAMAAABABIAAAFIgBAIIAAAJIAAAEIgBACIAAACIABAEIAAAGQAAAAAAABQAAAAAAABQAAAAgBAAQAAABAAAAQAAAAgBAAQAAABAAAAQAAABAAAAQAAABAAABIABAGIACAEQAAAAAAAAQAAABAAAAQAAAAAAABQAAAAAAAAIgDADIgDABIgMAAIgaAAIgaAAIgGAAIAABiIgBAuIgDACIgHACQgEABgDgCQgDgBgGABIgMABIgHAAIgKgBg");
	this.shape_5.setTransform(1430.0083,538.725);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#0081FB").s().p("AhCC5IgTgVIAAhiIAAiBIAAhjIAAgIIAQgOIABAAIAHAAIAwAAIAvAAQAVAAAFABIAJADIAHAGIAFAFIACACIAEA4IAAAWIgBC3IABAAIgBAZIgBAgQgBAPgBAEIgFAGIgGAHQgEACgCAAgAgGh4QgKAAAAAGIAADmQAAAGAGAAIAMgDQAJgDAHAAQAAAAAAAAQABAAAAAAQAAgBAAAAQAAgBAAgBIAAgGIAAgHIgBgEIAAgBIABAAIgBAAIAAjHIgBgJQAAgEgCgBQgKgCgIAAIgDAAg");
	this.shape_6.setTransform(1408.0875,538.4125);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#0081FB").s().p("Ag2C6QgDgBgHgFIgPgOQgIgHgCgEQgBgDgBgPIgBgfIgBggIAAgNIAGAAIAPAAIAOAAIAJABIAHABIAKAAIAEgBIACAAIAAABIABABIAAAEIAAAKIgBASIABARQAAAHABAAIAOABIAOACQAHAAAFgBQAFgBAAgFIAAhgIhbAAIgCAAIgKgKIgIgHIABgHIAAgBIAAgEIAAgCQgBhjABg0IAAgIIAQgOIABAAIA0gBIA4AAQAaAAAFABQAFACAEAFIAJALIAGAMIADAFIAABHIgCAAIgFAAIgFAAIgEAAIgQABIgVAAQgKAAgDgCIAAgGIAAgNIAAgNQgBgGgBAAIgHgBIgMgBIgIABIgFABIgGAAIgGAAIgCAAIAABRIBZgBIAVASIAAACIABAGIAAAFIgCAGIACAAIgBBgIAABEIgTAWg");
	this.shape_7.setTransform(1386.225,538.6);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#666666").s().p("AAOAfIgIg9IAcAAIgIA9gAgZAfIgIg9IAcAAIgIA9g");
	this.shape_8.setTransform(1280.4,944.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#666666").s().p("AAaBUIgngyIgRARIAAAhIgdAAIAAinIAdAAIAABiIAzgyIAnAAIg3AzIA3BEg");
	this.shape_9.setTransform(1268.95,950.45);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#666666").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_10.setTransform(1253.725,952.725);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgIAFgEQAEgEAHgBQAIABAEAEQAFAEAAAIQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_11.setTransform(1242.975,950.15);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#666666").s().p("AhABUIAAinIBEAAQASAAAOAIQAOAHAHAOQAIAOAAATQAAASgIAMQgHAOgOAIQgOAIgSgBIgnAAIAAAugAgjAPIAjAAQARgBAKgJQAKgKAAgSQAAgQgKgKQgKgKgRgBIgjAAg");
	this.shape_12.setTransform(1232.475,950.45);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#666666").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_13.setTransform(1207.925,952.725);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgIAFgEQAEgEAHgBQAIABAEAEQAFAEAAAIQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_14.setTransform(1197.175,950.15);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#666666").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIAKQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMAAAJgEQAJgFAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOgBQgNAAgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_15.setTransform(1177.86,952.85);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#666666").s().p("AgYBVQgJgCgIgEQgGgDgFgDIANgSQAGADAIADQAIAEAMAAIAOgBQAHgCAGgEQAHgEAEgIQAEgIAAgNIAAgKQgCAHgGAEQgGAGgJACQgJAEgLAAQgSAAgNgIQgNgIgIgOQgGgNAAgTQgBgTAIgOQAHgOAOgHQANgJARABQAMgBAJAEQAJAEAFAEQAGAGACAFIAAgUIAcAAIAABqQAAASgFANQgGANgJAHQgLAIgMADQgMAEgMgBQgNABgJgDgAAAhBQgRAAgKALQgKALgBATQABAUAKAJQAKALASAAQAPAAAKgJQAKgHABgRIAAgNQgBgSgKgJQgJgIgPAAIgCAAg");
	this.shape_16.setTransform(1162.2,955.35);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#666666").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_17.setTransform(1146.925,952.825);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#666666").s().p("AgIBLQgKgFgGgLQgFgMgBgPIAAgyIgNAAIAAgXIANAAIAAgnIAcAAIAAAnIAjAAIAAAXIgjAAIAAAxQAAAMAEAGQAFAHAKABIAKgCQAEgBAFgCIAJAUQgHAEgHACQgHADgJgBQgNABgKgGg");
	this.shape_18.setTransform(1135.45,951.1);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#666666").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_19.setTransform(1122.425,952.725);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgIAFgEQAEgEAHgBQAIABAEAEQAFAEAAAIQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_20.setTransform(1111.675,950.15);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#666666").s().p("AgOBUIhKinIAdAAIA7CHIA8iHIAdAAIhLCng");
	this.shape_21.setTransform(1099.2,950.45);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#666666").s().p("AAOAfIgIg9IAcAAIgIA9gAgZAfIgIg9IAcAAIgIA9g");
	this.shape_22.setTransform(1084.75,944.8);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#666666").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIAKQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMAAAJgEQAJgFAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOgBQgNAAgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_23.setTransform(1063.46,952.85);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#666666").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_24.setTransform(1053.2,950.45);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#666666").s().p("AgIBLQgKgFgGgLQgFgMgBgPIAAgyIgOAAIAAgXIAOAAIAAgnIAdAAIAAAnIAiAAIAAAXIgiAAIAAAxQgBAMAEAGQAEAHALABIAKgCQAEgBAEgCIAJAUQgFAEgIACQgHADgJgBQgOABgJgGg");
	this.shape_25.setTransform(1045.15,951.1);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgIAFgEQAEgEAHgBQAIABAEAEQAFAEAAAIQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_26.setTransform(1036.525,950.15);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#666666").s().p("AgIBLQgKgFgGgLQgFgMgBgPIAAgyIgOAAIAAgXIAOAAIAAgnIAcAAIAAAnIAjAAIAAAXIgjAAIAAAxQAAAMAEAGQAEAHALABIAKgCQAEgBAEgCIAJAUQgFAEgIACQgHADgJgBQgNABgKgGg");
	this.shape_27.setTransform(1028.95,951.1);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#666666").s().p("AAaBUIgngyIgRARIAAAhIgcAAIAAinIAcAAIAABiIA0gyIAlAAIg2AzIA2BEg");
	this.shape_28.setTransform(1008.1,950.45);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#666666").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_29.setTransform(996.375,952.825);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#666666").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_30.setTransform(983.675,952.85);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#666666").s().p("AAiA8IgihVIghBVIgeAAIgvh3IAeAAIAiBWIAihWIAZAAIAiBWIAihWIAeAAIgvB3g");
	this.shape_31.setTransform(965.65,952.85);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#666666").s().p("AgIBLQgKgFgGgLQgGgMAAgPIAAgyIgOAAIAAgXIAOAAIAAgnIAcAAIAAAnIAjAAIAAAXIgjAAIAAAxQAAAMAEAGQAFAHAKABIAKgCQAEgBAEgCIAJAUQgFAEgIACQgHADgJgBQgNABgKgGg");
	this.shape_32.setTransform(949.4,951.1);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#666666").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_33.setTransform(939.375,952.825);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#666666").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_34.setTransform(926.775,952.825);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#666666").s().p("AgvBWIgMgDIAIgXIAGACIAEAAQAHAAAEgDQAGgEACgGIADgFIADgHIACgFIg3h3IAeAAIAnBXIAohXIAdAAIhDCTQgFAOgLAHQgKAHgMAAIgLgCg");
	this.shape_35.setTransform(903.35,955.625);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#666666").s().p("ABQA9IAAhBQAAgNgEgHQgEgIgHgDQgHgDgHAAQgTAAgJAKQgJALAAARIAAA9IgbAAIAAhBQAAgNgEgHQgEgIgHgDQgHgDgHAAQgSAAgJAJQgJAJAAASIAAA/IgdAAIAAh3IAdAAIAAAVQACgGAFgFQAGgFAJgEQAIgDANAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAJgFQAKgEAOAAQAMAAALAEQAMAFAIAMQAHAMAAAUIAABEg");
	this.shape_36.setTransform(884.15,952.725);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#666666").s().p("AglBNQgNgHgHgOQgHgOAAgTQgBgTAIgNQAGgOAOgIQANgIASAAQALAAAJADQAJADAFAFQAHAFACAGIAAhDIAdAAIAACnIgdAAIAAgUQgDAFgFAFQgFAFgJAEQgJADgLAAQgTAAgNgIgAgbgGQgKAJAAAUQgBATAKALQALAKARAAQAQAAAKgIQAKgJABgRIAAgNQgBgQgKgIQgJgJgRAAQgRAAgKALg");
	this.shape_37.setTransform(854.8,950.575);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#666666").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIAKQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMAAAJgEQAJgFAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOgBQgNAAgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_38.setTransform(839.91,952.85);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#666666").s().p("AgIBLQgKgFgGgLQgGgMAAgPIAAgyIgOAAIAAgXIAOAAIAAgnIAdAAIAAAnIAiAAIAAAXIgiAAIAAAxQgBAMAEAGQAEAHALABIAKgCQAFgBADgCIAKAUQgGAEgIACQgHADgJgBQgOABgJgGg");
	this.shape_39.setTransform(828.05,951.1);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgIAFgEQAEgEAHgBQAIABAEAEQAFAEAAAIQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_40.setTransform(819.425,950.15);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#666666").s().p("AgOBSQgJgEgFgFQgGgFgCgFIAAAUIgcAAIAAinIAcAAIAABDQADgGAFgFQAGgFAJgDQAJgDALAAQASAAANAIQANAIAIAOQAGANAAATQAAATgHAOQgIAOgNAHQgNAIgRAAQgNAAgIgDgAgZgJQgKAIgBARIAAANQABASAKAIQAKAJAPgBQASAAAKgKQAKgLAAgTQAAgUgKgJQgKgLgSAAQgPAAgKAIg");
	this.shape_41.setTransform(808.7,950.575);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgIAFgEQAEgEAHgBQAIABAEAEQAFAEAAAIQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_42.setTransform(797.525,950.15);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#666666").s().p("AAhBUIAAhCQAAgNgEgGQgFgJgGgCQgHgEgIAAQgRAAgIAKQgJAJgBARIAABAIgcAAIAAinIAcAAIAABEQADgFAFgFQAGgGAIgDQAJgEAMABQAMgBALAFQAMAFAHALQAIANAAATIAABFg");
	this.shape_43.setTransform(786.825,950.45);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#666666").s().p("AAhA8IghgoIggAoIgiAAIAyg8Igyg7IAiAAIAgAnIAhgnIAjAAIgzA7IAzA8g");
	this.shape_44.setTransform(771.8,952.85);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#666666").s().p("Ag+BUIAAinIB8AAIAAAXIhfAAIAAAzIBNAAIAAAWIhNAAIAAAwIBfAAIAAAXg");
	this.shape_45.setTransform(757.15,950.45);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FF9900").s().p("AghA5QgMgFgHgMQgIgMAAgUIAAhEIAcAAIAABBQAAANAEAIQAEAHAHADQAHADAHAAQARAAAJgJQAJgJABgSIAAg/IAcAAIAAB3IgcAAIAAgVQgDAGgGAFQgFAFgJAEQgJADgLAAQgMAAgLgEg");
	this.shape_46.setTransform(1217.875,925.775);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FF9900").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_47.setTransform(1205.725,925.625);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FF9900").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_48.setTransform(1193.125,925.625);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FF9900").s().p("AAhBUIAAhCQAAgNgEgGQgFgIgGgEQgHgDgIAAQgRAAgIAKQgJAJgBARIAABAIgcAAIAAinIAcAAIAABEQADgFAFgFQAGgFAIgEQAJgDAMAAQAMgBALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_49.setTransform(1178.325,923.25);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FF9900").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_50.setTransform(1163.025,925.625);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FF9900").s().p("AhFBUIAAinIBTAAQAUAAAMANQAMALAAAVQAAAJgCAIQgDAHgGAHQALAFAGALQAGALAAAPQAAAOgGAMQgGAKgLAHQgLAGgPAAgAgpA9IA5AAQANAAAHgIQAHgHABgOQgBgMgHgHQgHgIgNAAIg5AAgAgpgPIAzAAQAKABAGgHQAGgFAAgLQAAgLgGgFQgGgHgKAAIgzAAg");
	this.shape_51.setTransform(1147.725,923.25);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FF9900").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_52.setTransform(1127.275,922.95);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FF9900").s().p("AgIBLQgKgGgGgKQgFgLgBgQIAAgyIgNAAIAAgYIANAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAFAHAKAAIAKgBQAEgBAFgCIAJAUQgHAEgHACQgHACgJABQgNgBgKgFg");
	this.shape_53.setTransform(1119.7,923.9);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FF9900").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_54.setTransform(1111.075,922.95);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FF9900").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_55.setTransform(1105.05,923.25);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FF9900").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_56.setTransform(1094.475,925.625);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FF9900").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_57.setTransform(1079.86,925.65);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FF9900").s().p("AAkBUIgZgvIgFABIgFAAIgmAAIAAAuIgdAAIAAinIBEAAQASAAAOAHQAOAIAHAOQAIAOAAASQAAASgHAMQgHANgNAIIAfA3gAglAOIAkAAQAQAAAKgKQAKgJAAgSQAAgQgKgKQgKgKgQgBIgkAAg");
	this.shape_58.setTransform(1065.425,923.25);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FF9900").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_59.setTransform(1040.675,925.525);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FF9900").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_60.setTransform(1025.375,925.625);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FF9900").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_61.setTransform(1014.325,925.625);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#FF9900").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_62.setTransform(1006.275,922.95);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FF9900").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_63.setTransform(1000.25,923.25);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FF9900").s().p("AA6BUIgUgvIhLAAIgUAvIgdAAIBJinIAcAAIBICngAAcANIgcg/IgbA/IA3AAg");
	this.shape_64.setTransform(987.925,923.25);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#FF9900").s().p("AgKA/QgEgFAAgHQAAgGAEgFQAEgEAGAAQAHAAAEAEQAEAFAAAGQAAAHgEAFQgEADgHAAQgGAAgEgDgAgKgnQgEgFAAgGQAAgHAEgEQAEgFAGAAQAHAAAEAFQAEAEAAAHQAAAGgEAFQgEAEgHAAQgGAAgEgEg");
	this.shape_65.setTransform(966.775,925.4);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FF9900").s().p("AgiBSQgSgGgOgKIAOgWQANAJAPAEQAPAFAOAAQAQgBAIgEQAJgFABgIQAAgIgFgGQgGgGgKgFQgKgEgKgDQgTgGgOgGQgNgIgHgKQgHgKAAgPQABgQAJgKQAJgKAOgEQAOgFAOABQASAAAQAGQAQAFANAJIgNAWQgHgFgLgFQgMgEgPgCIgCAAIgDAAQgOAAgIAFQgIAFgBAJQgBAIAGAFQAGAGAKAFIAVAIQARAFANAGQANAHAIAKQAHALgBAPQgBARgIAKQgJAKgOAEQgOAEgPAAQgVAAgTgHg");
	this.shape_66.setTransform(955.7767,923.2475);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FF9900").s().p("AgmBNQgQgJgJgQQgJgQAAgWIAAhjIAdAAIAABkQAAAUAMALQAMAMAUABQAUgBALgMQAMgLAAgUIAAhkIAdAAIAABjQAAAWgJAQQgJAQgRAJQgQAJgWAAQgVAAgRgJg");
	this.shape_67.setTransform(939.075,923.45);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FF9900").s().p("AgjBqQAMgIAJgPQALgPAEgVQAHgUAAgbQAAgZgHgVQgEgVgKgPQgKgPgMgIIAUAAQANAJALAPQAMAOAHAVQAHAUAAAaQAAAbgHAVQgHATgMAQQgLAOgNAJg");
	this.shape_68.setTransform(916.7,924.75);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#FF9900").s().p("AAkBUIgZgvIgFABIgFAAIgmAAIAAAuIgdAAIAAinIBEAAQASAAAOAHQAOAIAHAOQAIAOAAASQAAASgHAMQgHANgNAIIAfA3gAglAOIAkAAQAQAAAKgKQAKgJAAgSQAAgQgKgKQgKgKgQgBIgkAAg");
	this.shape_69.setTransform(903.675,923.25);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FF9900").s().p("AA6BUIgUgvIhLAAIgUAvIgdAAIBJinIAcAAIBICngAAcANIgcg/IgbA/IA3AAg");
	this.shape_70.setTransform(886.075,923.25);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FF9900").s().p("AAQBqQgNgJgLgOQgMgQgHgTQgIgVABgbQgBgaAIgUQAHgVAMgOQALgPANgJIATAAQgKAIgLAPQgKAPgFAVQgFAVgBAZQABAbAFAUQAGAVAKAPQAKAPAKAIg");
	this.shape_71.setTransform(871.65,924.75);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#FF9900").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_72.setTransform(850.475,925.525);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FF9900").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_73.setTransform(835.175,925.625);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#FF9900").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_74.setTransform(824.125,925.625);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FF9900").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_75.setTransform(811.61,925.65);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#FF9900").s().p("ABQA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgUAAgIAKQgJALABARIAAA9IgcAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgRAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAJgDAMAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAJgFQALgEANAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_76.setTransform(791.7,925.525);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FF9900").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_77.setTransform(771.725,925.625);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#FF9900").s().p("AhABUIAAinIBEAAQASAAAOAHQAOAIAHAOQAIAOAAASQAAATgIANQgHANgOAIQgOAHgSAAIgnAAIAAAugAgjAOIAjAAQARAAAKgKQAKgJAAgSQAAgQgKgKQgKgKgRgBIgjAAg");
	this.shape_78.setTransform(757.375,923.25);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#666666").s().p("AhABVIAAinIAcAAIAAAUQACgFAGgFQAFgFAJgEQAJgDAMAAQARAAANAIQANAHAIAOQAHAOAAATQAAATgGANQgIAOgNAIQgNAIgSAAQgLAAgJgDQgJgDgGgFQgGgFgCgGIAABDgAgZg2QgKAIgBASIAAANQABARAKAIQAKAIAPAAQASAAAKgLQAKgJAAgUQAAgTgKgLQgKgKgSAAIgBAAQgPAAgJAIg");
	this.shape_79.setTransform(1263.2,873.525);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_80.setTransform(1252.025,868.55);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#666666").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgCQgHgDgIAAQgRgBgIAKQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgDAMgBQAMABALAEQAMAFAHALQAIAMAAAUIAABFg");
	this.shape_81.setTransform(1241.325,868.85);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#666666").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_82.setTransform(1227.0071,871.2667);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#666666").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_83.setTransform(1215.925,871.225);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#666666").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAGAIAJQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgEQAJgEAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgMgJgGQgJgHgOAAQgNgBgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_84.setTransform(1203.41,871.25);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#666666").s().p("AglBNQgNgHgHgOQgIgOAAgTQAAgTAIgNQAHgOAMgIQAOgIASAAQALAAAJADQAJADAGAFQAFAFADAGIAAhDIAdAAIAACnIgdAAIAAgUQgCAFgGAFQgGAFgIAEQgJADgLAAQgTAAgNgIgAgbgGQgLAJAAAUQABATAJALQALAKARAAQARAAAJgIQAKgJABgRIAAgNQgBgQgKgIQgJgJgRAAQgRAAgKALg");
	this.shape_85.setTransform(1188,868.975);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#666666").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_86.setTransform(1173.025,871.225);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#666666").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAGAIAJQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgEQAJgEAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgMgJgGQgJgHgOAAQgNgBgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_87.setTransform(1158.41,871.25);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#666666").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_88.setTransform(1148.15,868.85);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#666666").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAGAIAJQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgEQAJgEAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgMgJgGQgJgHgOAAQgNgBgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_89.setTransform(1128.86,871.25);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#666666").s().p("ABQA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgUAAgIAKQgJALABARIAAA9IgcAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgRAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAJgDAMAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAKgFQAKgEANAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_90.setTransform(1108.95,871.125);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#666666").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAGAIAJQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgEQAJgEAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgMgJgGQgJgHgOAAQgNgBgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_91.setTransform(1089.06,871.25);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#666666").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgCQgHgDgIAAQgRgBgIAKQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgDAMgBQAMABALAEQAMAFAHALQAIAMAAAUIAABFg");
	this.shape_92.setTransform(1073.875,868.85);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#666666").s().p("AgIBLQgKgFgGgMQgFgLgBgQIAAgxIgNAAIAAgXIANAAIAAgmIAcAAIAAAmIAjAAIAAAXIgjAAIAAAwQAAAMAEAHQAEAHALABIAKgBQAEgBAEgDIAJAUQgFAEgIACQgHADgJAAQgNAAgKgGg");
	this.shape_93.setTransform(1061.1,869.5);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#666666").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgCQgHgDgIAAQgRgBgIAKQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgDAMgBQAMABALAEQAMAFAHALQAIAMAAAUIAABFg");
	this.shape_94.setTransform(1039.025,868.85);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#666666").s().p("AgIBLQgKgFgGgMQgFgLgBgQIAAgxIgOAAIAAgXIAOAAIAAgmIAcAAIAAAmIAjAAIAAAXIgjAAIAAAwQAAAMAEAHQAEAHALABIAKgBQAEgBAEgDIAJAUQgFAEgIACQgHADgJAAQgNAAgKgGg");
	this.shape_95.setTransform(1026.25,869.5);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_96.setTransform(1017.625,868.55);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#666666").s().p("AAiA8IgihWIghBWIgeAAIgwh3IAfAAIAiBVIAihVIAZAAIAiBVIAjhVIAdAAIgvB3g");
	this.shape_97.setTransform(1002.9,871.25);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#666666").s().p("AhBBVIAAinIAcAAIAAAUQADgFAFgFQAGgFAJgEQAIgDAMAAQATAAANAIQANAHAHAOQAHAOABATQgBATgHANQgHAOgNAIQgNAIgTAAQgLAAgIgDQgJgDgGgFQgFgFgEgGIAABDgAgZg2QgKAIgCASIAAANQACARAKAIQAKAIAPAAQASAAAKgLQAKgJABgUQgBgTgKgLQgKgKgSAAIgBAAQgPAAgJAIg");
	this.shape_98.setTransform(974.7,873.525);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#666666").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_99.setTransform(958.875,871.25);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#666666").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgCQgHgDgIAAQgRgBgIAKQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgDAMgBQAMABALAEQAMAFAHALQAIAMAAAUIAABFg");
	this.shape_100.setTransform(943.425,868.85);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#666666").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_101.setTransform(929.1071,871.2667);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#666666").s().p("AAaBUIgngyIgRAQIAAAiIgdAAIAAinIAdAAIAABiIAzgyIAmAAIg2AzIA2BEg");
	this.shape_102.setTransform(916.75,868.85);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#666666").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_103.setTransform(905.025,871.225);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#666666").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_104.setTransform(892.325,871.25);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#666666").s().p("AAiA8IgihWIghBWIgeAAIgvh3IAeAAIAiBVIAihVIAZAAIAiBVIAjhVIAdAAIgvB3g");
	this.shape_105.setTransform(874.3,871.25);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#666666").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIAMIgVAPQgFgIgJgEQgIgFgLABQgSAAgKAKQgKAKgBARQABASAKAKQAKAKASAAQALABAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_106.setTransform(846.975,871.25);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_107.setTransform(837.125,868.55);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#666666").s().p("ABQA9IAAhBQAAgNgEgHQgEgIgHgDQgHgDgIAAQgTAAgIAKQgJALAAARIAAA9IgbAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgSAAgJAJQgJAJAAASIAAA/IgdAAIAAh3IAdAAIAAAVQACgGAGgFQAFgFAJgEQAIgDANAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAJgFQAKgEAOAAQAMAAAMAEQALAFAIAMQAHAMAAAUIAABEg");
	this.shape_108.setTransform(821.7,871.125);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#666666").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_109.setTransform(801.625,871.25);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#666666").s().p("AgiBMQgUgLgLgTQgLgUAAgaQAAgZALgUQALgTAUgLQAUgLAZAAQAUAAARAHQARAHAMANIgVASQgIgJgMgEQgLgFgOAAQgRAAgOAHQgNAIgHANQgIAOAAARQAAASAIANQAHAOANAHQAOAIARAAQAOAAALgFQAMgFAIgIIAVASQgMANgRAHQgRAHgUAAQgZAAgUgLg");
	this.shape_110.setTransform(785.525,868.925);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#666666").s().p("AA6BUIgUgwIhLAAIgUAwIgdAAIBJinIAcAAIBICngAAcAOIgcg/IgbA/IA3AAg");
	this.shape_111.setTransform(758.575,868.85);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#FF9900").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_112.setTransform(977.5571,844.0667);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#FF9900").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIANIgVANQgFgHgJgEQgIgFgLABQgSAAgKAKQgKAKgBARQABASAKAKQAKAKASAAQALAAAIgEQAJgEAFgIIAVAPQgIAMgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_113.setTransform(964.375,844.05);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#FF9900").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAEQgEAFgIAAQgHAAgEgFg");
	this.shape_114.setTransform(954.525,841.35);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#FF9900").s().p("ABQA9IAAhBQAAgNgEgHQgEgIgHgDQgHgDgHAAQgTAAgJAKQgJALABARIAAA9IgcAAIAAhBQAAgNgEgHQgEgIgHgDQgHgDgIAAQgRAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAGgFQAFgFAJgEQAJgDAMAAQAJAAAJACQAJADAIAHQAGAGAEALQADgHAGgHQAGgGAKgFQAKgEANAAQAMAAAMAEQALAFAHAMQAIAMAAAUIAABEg");
	this.shape_115.setTransform(939.1,843.925);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#FF9900").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_116.setTransform(919.025,844.05);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#FF9900").s().p("AgiBMQgUgLgLgTQgLgUAAgaQAAgZALgUQALgTAUgLQAUgLAZAAQAUAAARAHQARAHAMANIgVASQgIgJgMgEQgLgFgOAAQgRAAgOAHQgNAIgHANQgIAOAAARQAAASAIANQAHAOANAHQAOAIARAAQAOAAALgFQAMgFAIgIIAVASQgMANgRAHQgRAHgUAAQgZAAgUgLg");
	this.shape_117.setTransform(902.925,841.725);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#FF9900").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_118.setTransform(877.625,844.05);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#FF9900").s().p("AhJBUIAAinIBBAAQAYAAATAKQASALALATQAKATAAAYQAAAagKASQgLATgSAKQgTALgYAAgAgtA8IAiAAQARgBANgHQANgHAHgOQAHgOABgRQgBgRgHgNQgHgOgNgHQgNgHgRAAIgiAAg");
	this.shape_119.setTransform(861.275,841.65);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#FF9900").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_120.setTransform(835.775,843.925);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#FF9900").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIAKQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMAAAJgEQAJgFAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOAAQgNgBgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_121.setTransform(820.56,844.05);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#FF9900").s().p("ABQA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgTAAgIAKQgJALAAARIAAA9IgbAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgSAAgJAJQgJAJAAASIAAA/IgdAAIAAh3IAdAAIAAAVQACgGAGgFQAFgFAJgEQAIgDANAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAJgFQALgEANAAQAMAAAMAEQALAFAIAMQAHAMAAAUIAABEg");
	this.shape_122.setTransform(800.65,843.925);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#FF9900").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_123.setTransform(780.575,844.05);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#FF9900").s().p("AAqBUIgqh8IgoB8IgdAAIg3inIAcAAIAqB+IAph+IAbAAIApB+IAqh+IAcAAIg3Cng");
	this.shape_124.setTransform(762.35,841.65);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#FF9900").s().p("AggBQQgNgGgIgIQgIgIgFgIIAUgRQAJANAKAGQALAIAQgBQALABAJgEQAKgFAFgIQAFgGAAgLQAAgLgGgHQgGgIgKgDQgKgEgLAAQgJAAgIADQgJACgJADIgRgKIAJhMIBlAAIAAAZIhLAAIgFAlIAPgEIAOgCQAQAAAOAHQAPAFAJANQAJALAAAUQAAASgJAOQgIAMgQAIQgQAHgTAAQgSAAgNgGg");
	this.shape_125.setTransform(703.95,841.85);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#FF9900").s().p("Ag6BVIAAgYIBDhAQAKgJAEgIQAFgIAAgGQAAgLgHgHQgHgGgNgBQgLABgKAFQgKAGgIAKIgVgPQALgQAPgIQAQgIARAAQAPAAANAFQANAGAHALQAHALABAQQAAALgGALQgFALgOAMIg1AzIBSAAIAAAYg");
	this.shape_126.setTransform(688.925,841.525);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#FF9900").s().p("AgkBMQgQgKgJgTQgKgUAAgbQAAgaAKgTQAJgUAQgLQAQgLAUABQAVgBAQALQAQALAJAUQAJATABAaQgBAbgJAUQgJATgQAKQgQALgVAAQgUAAgQgLgAgfgrQgMAPAAAcQAAAdAMAQQALAPAUAAQAVAAALgPQAMgQAAgdQAAgcgMgPQgLgQgVAAQgUAAgLAQg");
	this.shape_127.setTransform(673.925,841.7);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#FF9900").s().p("Ag6BVIAAgYIBDhAQAKgJAEgIQAFgIAAgGQAAgLgHgHQgHgGgNgBQgLABgKAFQgKAGgIAKIgVgPQALgQAPgIQAQgIARAAQAPAAANAFQANAGAHALQAHALABAQQAAALgGALQgFALgOAMIg1AzIBSAAIAAAYg");
	this.shape_128.setTransform(658.925,841.525);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#0081FB").s().p("AgWC5Ig1AAIgYAAIgBgIIAAgRIgBgSIAAgLIgCgKIgBgGIABgDIAAgBIACAAIALAAIAMAAQAHgBAAgBIABgjIAAhKIAAhJQAAghgBgCQgBgBgEABIgKAAIgLABIgGgBQgCgBAAgGIgBgOIABgPIABgJIACgMQAAgHABgFQACgFAGgBQA9gDA7ACIAvABIAFAEIAKAKIAJAMQAFAGABAEQABAFAAAUIAAArIAAApIgBASIABAwIABAZIAAAlIAAAjIAAARIgIAKIgMAQIgJAJIgDABIgBACIgCADQgDABgFABIgeAAIg3AAgAAHh1IgBABIgBABIgBACIAAAAIACA0IgCBOIAAAAIADBlIAQgHIACgBIADgEIAEgEIACgEIAAgRIAAgeIAAgFIAAhgIAAgQIAAgEIAAgVIAAgHIgDgDIgIgHIgIgGIgGgDIgBAAIgBAAg");
	this.shape_129.setTransform(994.65,780.41);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#0081FB").s().p("AARC7IgrAAIgGAAIgEAAIgIAAIAAgBIgPABIgHAAIgJgBIgHgBIgCABIgEAAQAAAAAAAAQgBAAAAgBQAAAAAAAAQAAgBgBAAIAAgbIgBg+IgBhEIgBgsIgBgmIABg3IABgxIACgYQACgCAbgBIA+AAIA+ABQAbABACABIACAKIABAPQgBAIgBACIgBAFIgBADIAAADIACAKIACAMIAAAHIgWABIgpABIgjAAIgQABIAAAYIAAA4IAFAAIAdAAIAcAAQAMAAABABIAAAFIgBAIIAAAJIgBAEIAAACIAAACIABAEIAAAGQAAAAAAABQAAAAAAABQgBAAAAAAQAAABgBAAQAAAAAAAAQAAABAAAAQAAABAAAAQAAABAAABIABAGIACAEQAAAAAAAAQABABAAAAQAAAAgBABQAAAAAAAAIgDADIgDABIgMAAIgaAAIgaAAIgGAAIAABUIAJgBIAqAAIAnAAIARABIABAFIgBAJIAAAIIgBAFIAAACIAAADIABADIAAAGIgCADIgBAEIACAGIABAEQAAABAAAAQAAAAAAAAQAAABAAAAQAAAAAAABIgDACIgDABIgVAAIgrAAg");
	this.shape_130.setTransform(970.7,780.325);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#0081FB").s().p("AACC6QgLgBgPAAIgEAAIgIAAIgFAAIgCAAIgDABQgBAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAIgDgaIgIg/IgJhEIgFgsIgFgmIgFg3IgEgyQgCgVABgDIAGAAIAKAAIAUAAIAbABIAAABIABAAIABACIACADIABADIACAMIADAZIADAcIAAAEIACAQIADAjIAHBbIAJhbIADgjIABgQIACgQIACgaIACgVQABgJABgBIABgCIACgEIABgBIABgBIAAAAIAoABIAHABIAKAAIAGAAIAAAYIgFAyIgFA3IgEAmIgGAsIgJBEIgHA/IgEAaQAAAAAAABQAAAAAAAAQAAABgBAAQAAAAAAAAIgEgBIgCAAQgCAAgDABIgHABIgcgBg");
	this.shape_131.setTransform(948.4383,780.175);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#0081FB").s().p("AgeC5IgDAAIgLAAIgHABIgIAAQgEAAgDgBIgBAAIgIAAIgCAAIgDAAIAAgMIABgCIAAgEIAAgPIgBgIIABgMIgChXIgCg/IAAgmIAAg3IABgyIACgYIAGAAIAKAAIAUAAQALACAPAAIABAAIABAAIAAACIACADIABADIABAMIAAAZIAAAcIAAAEIAAAQIAABUIABBqIABAUIBdgBIAAADIABAHIAAAHIgBAFIABAGIAAAFIAAAFIgBAHIAAAJIAAAIIgBAEIhkAAIgHABIgFgBg");
	this.shape_132.setTransform(927.2375,780.4167);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#0081FB").s().p("AhCC5IgTgVIAAhiIAAiBIAAhjIAAgIIAQgOIABAAIAHAAIAwAAIAvAAQAVAAAFABIAJADIAHAGIAFAFIACACIAEA4IAAAWIgBC3IABAAIgBAZIgBAgQgBAPgBAEIgFAGIgGAHQgEACgCAAgAgGh4QgKAAAAAGIAADmQAAAGAGAAIAMgDQAJgDAHAAQAAAAAAAAQABAAAAAAQAAgBAAAAQAAgBAAgBIAAgGIAAgHIgBgEIAAgBIABAAIgBAAIAAjHIgBgJQAAgEgCgBQgKgCgIAAIgDAAg");
	this.shape_133.setTransform(906.3875,780.0125);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#0081FB").s().p("AACC6QgLgBgPAAIgEAAIgIAAIgFAAIgCAAIgDABQgBAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAIgDgaIgIg/IgJhEIgFgsIgFgmIgFg3IgEgyQgCgVABgDIAGAAIAKAAIAUAAIAbABIAAABIABAAIABACIACADIABADIACAMIADAZIADAcIAAAEIACAQIADAjQADAuAEAtIAJhbIADgjIABgQIACgQIACgaIACgVQABgJABgBIABgCIACgEIABgBIABgBIAAAAIAoABIAHABIAKAAIAGAAIAAAYIgFAyIgFA3IgEAmIgGAsIgJBEIgHA/IgEAaQAAAAAAABQAAAAAAAAQAAABgBAAQAAAAAAAAIgEgBIgCAAQgCAAgDABIgHABIgcgBg");
	this.shape_134.setTransform(884.9383,780.175);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#0081FB").s().p("AA+C7IgLgCQgHAAgDACQgCABgEgBIgHgCIgEgCIAAgGQgIgTgRg3IgWhBIAABjIgBAuIgDACIgHACQgEABgCgBQgDgCgGAAIgMACIgIAAIgJgBQgFgBgCAAIgCAAIgDABQgBAAAAAAQAAAAAAgBQgBAAAAAAQAAgBAAAAIAAgaIgCg/IgBhEIgBgsIgBgmIABg3IABgyQAAgVACgDIAFAAIAKAAIAGAAIAtgCIABABIAAABIABADIABABIABACIABADIAtCUIAAg+IAAgQIAAgdIAAgeIABgOIABgCIACgEIAAgBIACgBIAsACIAFAAIALAAIAGAAQABADAAAVIACAyIAAA3IgBAmIgBAsIgBBEIgCA/IAAAaQAAAAAAABQAAAAgBAAQAAABAAAAQAAAAgBAAIgDgBIgCAAQgCAAgFABIgJABIgIAAg");
	this.shape_135.setTransform(862.375,780.175);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#0081FB").s().p("AARC5IgCAAIgMAAIgGABIgHAAQgFAAgDgBIgBAAIgIAAIgBAAIghAAIAAgMIAAgDIABgGIABgGIgBgFIgBgFIAAgJIABgIIAAgEIAdAAIgChVIgBg8IgBguIABg/IgdAAIAAgDIAAgHIgBgIIgBgGIAAgGIABgGIAAgFIAAgDIAAgDIAAgFIAAgEIAAgCIAiAAIAEAAIAKAAIAQAAIBAABIABADIABAIIAAAJIgCAGQAAAAAAABQAAAAAAABQAAAAAAABQAAAAAAABIAAAHIABAGIABACIAAAMIgfAAIAAARIAAAEIAAAQIAABiIgBB3IAfgBIAAACIAAAFIAAAEIAAAEIAAAGIABAFIgBAFIAAAHIgBAJIAAAIIAAAEIgkAAIgGABIgFgBg");
	this.shape_136.setTransform(842.2125,780.425);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#0081FB").s().p("ABHC7IgMgCQgGAAgDACQgDABgEgBIgGgCIgEgCIAAgbIAAhAIgBhPIgUAgQgJANgBAAIgCABIgCAAIgCgBIgJgOIgTgdIAABOIAAA/IgBAbIgDACIgHACQgEABgDgBQgDgCgGAAIgMACIgHAAIgKgBQgEgBgCAAIgCAAIgEABQAAAAAAAAQgBAAAAgBQAAAAAAAAQAAgBAAAAIgBgaIgBg/IgBhEIgCgsIAAgmIAAg3IABgyIACgYIAGAAIAKAAIAFAAIAXgCIABAAIAVAAIABABIABABIABAEIABABIABABQAGAOAFASIAKAiIAGAUIADAIQACAAAGgOIALgfIAKggIAFgRIACgCIABgEIABgBIABgBIAtACIAFAAIAKAAIAGAAQABADABAVIABAyIABA3IgBAmIgBAsIgCBEIgBA/IAAAaIgCACIgEgBIgBAAQgCAAgFABIgKABIgHAAg");
	this.shape_137.setTransform(804.0625,780.175);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#0081FB").s().p("AAzC8QgBgCgFgTIgLgxIhFAAIgLAwQgEASgCACQgDABgFAAIgMgDIgPgDQgGAAgEACIgEABIgCgBIgBgCIgCgDIgCgBQAAAAAAAAQAAAAAAgBQAAAAgBAAQAAAAAAgBIAAgDIAAgEIABgDIAAgCIAGgjIANhTIANhQIAGgnIACgGIAEgIIAEgRIAGggIAFggIAEgQQABgBANgBQAMgCAQAAQAPAAANABQAMABACACIAMA6IAZB4IAYB3IAKA1IAAABIgBADIgCAFIgDAEIgGACIgHABIgEABIgCACIgCACIgJACIgNACQgHAAgDgCgAgGgPIgPBGIApAAIgPhGIgFgeg");
	this.shape_138.setTransform(778.5625,780.1188);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#0081FB").s().p("AgwC6QgDgCgGAAIgMACIgHAAIgIgBQgDgBgCAAIgCAAIgDABQgBAAAAAAQAAAAAAgBQgBAAAAAAQAAgBAAAAIAAgaIgBg/IgChEIgBgsIAAgmIAAg3IABgyIACgYIAFAAIALAAIAUAAIACABICMADIADACIAGAEIAGAFIACAFIAAATIAAAuIAAAwIAAAXQAAADgCADIgFAGIgFAFIgCACIgDAAIgHABIgHABIgGAAIgMAAIAXBPIAVBOIAJAiIgGACIgCgBIgEAAIgFgBIgFAAIgHgBIgGgBIgEAAIgHABIgNABIgMABIgGABIgwjBIgGAAIABB5IABAxIAAAUIgDABIgGACIgHABIgFAAgAgehlIAAAUIADAAIAGAAIAHAAIAFAAIAJABIAIABIAGAAIAHgBIAFgBIABgEIAAgIIgBgIIAAgDQAAgBgIAAIgSAAIgSAAIgIgBIgEgBg");
	this.shape_139.setTransform(753.5875,780.275);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#0081FB").s().p("AhKC6IgTgWIAAhjIAAh/IABhkIAAgIIAPgOIACAAIA1gBIA5AAQAaAAAGACQAFABAEAJIAJATIAGATIADAIIAAAmIgCAAIgFAAIgFAAIgEAAIgQABIgVAAIgNgCIAAgDIAAgLIAAgJQAAgBAAgBQgBgBAAAAQAAgBAAAAQAAAAgBAAIgIgBIgOgBIgJABIgFABIgGAAIgFAAIgDAAIAADpQAAAFAGABQAFABAJAAIAPgCIAOgBQAAAAABAAQAAAAAAgBQAAAAAAgBQAAgBAAAAIAAgIIAAgIIgBgDIAAgCIABgBIAAAAIAAgCIAAgYIAAgaQgBgMgCgDQgDgBgIAAIgPACIgHAAIgEAAIgBgDIgBgJIAAgIIABgEIAAgFIgBgHIAAgDIAAgEIgBgKIAAgLQAAgGABgCQACgBANgBIAegBIAiAAIAEABIADAAIAFADIARAZIABACIABADIAAA1IgBA0IABAAIAAAGIAAALIgBAOIgBAMQgBAGgBACIgHAJIgLAPIgKAMQgFAGgCAAg");
	this.shape_140.setTransform(730.2625,780.35);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#0081FB").s().p("AhCC5IgTgVIAAhiIAAiBIAAhjIAAgIIAQgOIABAAIAHAAIAwAAIAvAAQAVAAAFABIAJADIAHAGIAFAFIACACIAEA4IAAAWIgBC3IABAAIgBAZIgBAgQgBAPgBAEIgFAGIgGAHQgEACgCAAgAgGh4QgKAAAAAGIAADmQAAAGAGAAIAMgDQAJgDAHAAQAAAAAAAAQABAAAAAAQAAgBAAAAQAAgBAAgBIAAgGIAAgHIgBgEIAAgBIABAAIgBAAIAAjHIgBgJQAAgEgCgBQgKgCgIAAIgDAAg");
	this.shape_141.setTransform(708.4375,780.0125);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#0081FB").s().p("AgwC6QgDgCgGAAIgMACIgHAAIgIgBQgDgBgCAAIgCAAIgDABQgBAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAIAAgaIgBg/IgChEIgBgsIAAgmIAAg3IABgyQABgVABgDIAFAAIALAAIAUAAIACABICMADIADACIAGAEIAGAFIACAFIAAATIAAAuIAAAwIAAAXQAAADgCADIgFAGIgFAFIgCACIgDAAIgHABIgHABIgGAAIgMAAIAXBPIAVBOIAJAiIgGACIgCgBIgEAAIgFgBIgFAAIgHgBIgGgBIgEAAIgHABIgNABIgMABIgGABIgwjBIgGAAIABB5IABAxIAAAUIgDABIgGACIgHABIgFAAgAgehlIAAAUIADAAIAGAAIAHAAIAFAAIAJABIAIABIAGAAIAHgBIAFgBIABgEIAAgIIgBgIIAAgDQAAgBgIAAIgSAAIgSAAIgIgBIgEgBg");
	this.shape_142.setTransform(685.7875,780.275);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#0081FB").s().p("AguC6QgDgCgGAAIgMACIgIAAIgHgBQgEgBgBAAIgCAAIgEABQAAAAAAAAQgBAAAAgBQAAAAAAAAQAAgBAAAAIgBgaIgBg/IgBhEIgBgsIgBgmIAAg3IABgyIACgYIAGAAIAKAAIAUAAIADABICLADIADACIAGAEIAGAFIADAFIAAATIAAAuIgBAwIAAAXQAAADgCADIgFAGIgFAFIgCACIgDAAIgGABIgIABIgFAAIgUAAIglAAIgiAAIABB5IABAxIAAAUIgCABIgGACIgHABIgFAAgAgchlIAAAUIACAAIAGAAIAHAAIAGAAIAIABIAJABIAGAAIAHgBIAFgBIABgEIgBgIIAAgIIAAgDQAAgBgJAAIgTAAIgRAAIgIgBIgDgBg");
	this.shape_143.setTransform(661.8125,780.275);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#666666").s().p("AAWBUIAAgjIhbAAIAAgZIBbhrIAcAAIAABrIAUAAIAAAZIgUAAIAAAjgAgkAYIA6AAIAAhEg");
	this.shape_144.setTransform(876.825,681.05);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#666666").s().p("AgiBUQgNgDgLgJIAPgVQAIAFAIADQAIACAJAAQAPAAAKgIQAKgIAGgLQAFgNACgPQgIAJgMAFQgLAEgNAAQgRAAgOgGQgNgHgIgMQgIgMgBgSQABgSAIgNQAJgMAPgHQAPgFARAAQANAAANADQANAFALAKQAKALAGARQAFASgCAZQgCAPgEAPQgEAOgJANQgJAMgOAHQgOAIgTAAQgOAAgMgDgAgVg5QgIADgGAHQgEAHgBAKQABAJAEAIQAGAHAIAEQAIACALAAQALABAJgDQAJgDAFgIQAFgHgBgKQgBgLgGgHQgGgHgIgDQgJgEgJAAQgKABgIAEg");
	this.shape_145.setTransform(861.8036,681.1);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#666666").s().p("AgKALQgEgEAAgHQAAgGAEgEQAEgEAGAAQAHAAAEAEQAEAEAAAGQAAAHgEAEQgEAEgHAAQgGAAgEgEg");
	this.shape_146.setTransform(850.825,688.325);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#666666").s().p("AgfBQQgNgGgJgIQgIgIgFgIIAVgQQAHAKALAIQAKAHARABQASgBAKgIQALgJABgPQAAgLgGgHQgFgHgJgCQgIgEgLAAIgIABIgIACIgOgPIAxgsIhLAAIAAgZIBtAAIAAAZIgoAkQAOABAMAGQAMAHAIAKQAHALAAARQAAARgIANQgIANgQAIQgPAHgUAAQgSAAgNgGg");
	this.shape_147.setTransform(839.85,681.25);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#666666").s().p("AgKA/QgEgFAAgHQAAgGAEgFQAEgEAGAAQAHAAAEAEQAEAFAAAGQAAAHgEAFQgEADgHAAQgGAAgEgDgAgKgnQgEgFAAgGQAAgHAEgEQAEgFAGAAQAHAAAEAFQAEAEAAAHQAAAGgEAFQgEAEgHAAQgGAAgEgEg");
	this.shape_148.setTransform(820.125,683.2);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#666666").s().p("AA6BUIgUgvIhLAAIgUAvIgdAAIBJinIAcAAIBICngAAcANIgcg/IgbA/IA3AAg");
	this.shape_149.setTransform(807.675,681.05);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#666666").s().p("AhABUIAAinIBEAAQASAAAOAHQAOAIAHAOQAIAOAAASQAAATgIANQgHANgOAIQgOAHgSAAIgnAAIAAAugAgjAOIAjAAQARAAAKgKQAKgJAAgSQAAgQgKgKQgKgKgRAAIgjAAg");
	this.shape_150.setTransform(793.075,681.05);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#666666").s().p("AgjBMQgUgLgLgTQgMgUAAgaQAAgZAMgUQALgTAUgLQAUgLAZAAQAWAAARAHQARAHALANIgVASQgIgJgMgEQgMgFgOAAQgSAAgNAHQgNAIgIANQgHAOAAARQAAASAHAOQAIANAOAIQANAHASABQAMAAAKgEQAKgDAHgGIAAgwIAdAAIAAA9IgBAAQgLANgRAGQgRAHgWAAQgaAAgUgLg");
	this.shape_151.setTransform(775.275,681.125);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#666666").s().p("AgiBMQgUgLgLgTQgLgUAAgaQAAgZALgUQALgTAUgLQAUgLAZAAQAUAAARAHQARAHAMANIgVASQgIgJgMgEQgLgFgOAAQgRAAgOAHQgNAIgHANQgIAOAAARQAAASAIANQAHAOANAHQAOAIARAAQAOAAALgFQAMgFAIgIIAVASQgMANgRAHQgRAHgUAAQgZAAgUgLg");
	this.shape_152.setTransform(758.125,681.125);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#666666").s().p("AgvBWIgLgDIAHgXIAFACIAFAAQAGAAAFgDQAGgEACgGIADgFIADgHIACgFIg2h3IAdAAIAnBXIAohXIAdAAIhDCTQgFAOgKAHQgLAHgNAAIgKgCg");
	this.shape_153.setTransform(1138.6,657.025);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#666666").s().p("AgIBLQgKgFgGgMQgFgLgBgQIAAgxIgNAAIAAgXIANAAIAAgmIAcAAIAAAmIAjAAIAAAXIgjAAIAAAxQAAAMAEAGQAFAHALABIAJgBQAFgBAEgDIAJAUQgHAEgHACQgHACgJAAQgNABgKgGg");
	this.shape_154.setTransform(1126.55,652.5);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_155.setTransform(1117.925,651.55);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#666666").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_156.setTransform(1108.3071,654.2667);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#666666").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_157.setTransform(1097.225,654.225);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#666666").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAGAIAJQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgDQAJgFAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOAAQgNgBgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_158.setTransform(1084.71,654.25);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#666666").s().p("AgOA8Ig3h3IAfAAIAmBXIAohXIAeAAIg3B3g");
	this.shape_159.setTransform(1071.15,654.25);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_160.setTransform(1060.625,651.55);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#666666").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_161.setTransform(1049.925,654.125);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#666666").s().p("AgmBNQgQgJgJgQQgJgQAAgWIAAhjIAdAAIAABkQAAAUAMAMQAMAMAUAAQAUAAALgMQAMgMAAgUIAAhkIAdAAIAABjQAAAWgJAQQgJAQgRAJQgQAJgWAAQgVAAgRgJg");
	this.shape_162.setTransform(1033.375,652.05);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#666666").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_163.setTransform(1008.025,654.125);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#666666").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_164.setTransform(992.625,654.25);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_165.setTransform(981.825,651.55);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#666666").s().p("AgIBLQgKgFgGgMQgFgLgBgQIAAgxIgNAAIAAgXIANAAIAAgmIAcAAIAAAmIAjAAIAAAXIgjAAIAAAxQAAAMAEAGQAFAHAKABIAKgBQAEgBAEgDIAJAUQgFAEgIACQgHACgJAAQgNABgKgGg");
	this.shape_166.setTransform(974.25,652.5);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#666666").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_167.setTransform(961.325,654.225);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#666666").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIANIgVANQgFgHgJgEQgIgFgLABQgSAAgKAKQgKAKgBARQABASAKAKQAKAKASAAQALABAIgFQAJgEAFgIIAVAOQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_168.setTransform(947.375,654.25);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#666666").s().p("AghA5QgMgFgHgMQgIgMAAgUIAAhEIAcAAIAABBQAAANAEAIQAEAHAHADQAHADAHAAQARAAAJgJQAJgJABgSIAAg/IAcAAIAAB3IgcAAIAAgVQgDAGgGAFQgFAFgJAEQgJADgLAAQgMAAgLgEg");
	this.shape_169.setTransform(932.875,654.375);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#666666").s().p("AglBNQgNgHgHgOQgHgOgBgTQAAgTAIgNQAGgOANgIQAOgIASAAQALAAAJADQAJADAGAFQAGAFACAGIAAhDIAdAAIAACnIgdAAIAAgUQgDAFgFAFQgGAFgIAEQgJADgLAAQgTAAgNgIgAgbgGQgLAJAAAUQAAATAKALQALAKARAAQARAAAJgIQAKgJABgRIAAgNQgBgQgKgIQgJgJgRAAQgRAAgKALg");
	this.shape_170.setTransform(917,651.975);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#666666").s().p("Ag9BUIAAinIB7AAIAAAYIhfAAIAAAxIBNAAIAAAXIhNAAIAAAvIBfAAIAAAYg");
	this.shape_171.setTransform(902.25,651.85);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#666666").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_172.setTransform(878.5071,654.2667);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#666666").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_173.setTransform(869.075,651.55);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#666666").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_174.setTransform(861.625,654.225);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#666666").s().p("AglBNQgNgHgHgOQgIgOAAgTQABgTAGgNQAIgOAMgIQAOgIASAAQALAAAJADQAJADAGAFQAFAFADAGIAAhDIAcAAIAACnIgcAAIAAgUQgCAFgGAFQgGAFgIAEQgJADgMAAQgRAAgOgIgAgbgGQgLAJAAAUQAAATALALQAKAKARAAQAQAAALgIQAJgJABgRIAAgNQgBgQgJgIQgKgJgRAAQgRAAgKALg");
	this.shape_175.setTransform(848.45,651.975);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#666666").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_176.setTransform(838.325,651.85);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#666666").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_177.setTransform(818.825,654.125);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#666666").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_178.setTransform(803.525,654.225);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#666666").s().p("AgIBLQgKgFgGgMQgGgLAAgQIAAgxIgOAAIAAgXIAOAAIAAgmIAdAAIAAAmIAiAAIAAAXIgiAAIAAAxQgBAMAEAGQAEAHALABIAKgBQAFgBADgDIAKAUQgGAEgIACQgHACgJAAQgOABgJgGg");
	this.shape_179.setTransform(792.05,652.5);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#666666").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_180.setTransform(783.45,651.85);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#666666").s().p("AghA5QgMgFgHgMQgIgMAAgUIAAhEIAcAAIAABBQAAANAEAIQAEAHAHADQAHADAHAAQARAAAJgJQAJgJABgSIAAg/IAcAAIAAB3IgcAAIAAgVQgDAGgGAFQgFAFgJAEQgJADgLAAQgMAAgLgEg");
	this.shape_181.setTransform(772.775,654.375);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#666666").s().p("AgiBSQgSgGgOgKIAOgWQANAJAPAEQAPAFAOAAQAQgBAIgEQAJgFABgIQAAgIgFgGQgGgGgKgFQgKgEgKgDQgTgGgOgGQgNgIgHgKQgHgKAAgPQABgQAJgKQAJgKAOgEQAOgFAOABQASAAAQAGQAQAFANAJIgNAWQgHgFgLgFQgMgEgPgCIgCAAIgDAAQgOAAgIAFQgIAFgBAJQgBAIAGAFQAGAGAKAFIAVAIQARAFANAGQANAHAIAKQAHALgBAPQgBARgIAKQgJAKgOAEQgOAEgPAAQgVAAgTgHg");
	this.shape_182.setTransform(757.1767,651.8475);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#FF9900").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_183.setTransform(908.1071,625.0667);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#FF9900").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_184.setTransform(897.025,625.025);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#FF9900").s().p("AghA5QgMgFgHgMQgIgMAAgUIAAhEIAcAAIAABBQAAANAEAIQAEAHAHADQAHADAHAAQARAAAJgJQAJgJABgSIAAg/IAcAAIAAB3IgcAAIAAgVQgDAGgGAFQgFAFgJAEQgJADgLAAQgMAAgLgEg");
	this.shape_185.setTransform(884.325,625.175);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#FF9900").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_186.setTransform(868.925,625.05);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#FF9900").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_187.setTransform(853.475,624.925);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#FF9900").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_188.setTransform(838.075,625.05);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#FF9900").s().p("AApBUIAAhHIhQAAIAABHIgdAAIAAinIAdAAIAABKIBQAAIAAhKIAcAAIAACng");
	this.shape_189.setTransform(822.075,622.65);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#FF9900").s().p("AAhBUIAAhCQAAgNgEgGQgFgIgGgEQgHgCgIAAQgRgBgIAKQgJAJgBARIAABAIgcAAIAAinIAcAAIAABEQADgFAFgFQAGgFAIgEQAJgDAMAAQAMgBALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_190.setTransform(797.125,622.65);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#FF9900").s().p("AgIBLQgKgGgGgKQgFgLgBgQIAAgyIgNAAIAAgYIANAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAFAHAKAAIAKgBQAEAAAEgDIAJAUQgFAEgIACQgHACgJAAQgNAAgKgFg");
	this.shape_191.setTransform(784.35,623.3);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#FF9900").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_192.setTransform(775.725,622.35);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#FF9900").s().p("AAiA8IgihVIghBVIgeAAIgvh3IAdAAIAjBVIAihVIAaAAIAhBVIAihVIAeAAIgvB3g");
	this.shape_193.setTransform(761,625.05);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#FF9900").s().p("AgjBrQALgKALgPQAJgPAGgUQAGgVAAgaQAAgZgGgVQgGgUgJgPQgKgPgMgKIAUAAQAOAKAKAPQAMAPAHAUQAIAVgBAZQABAbgIAUQgHAVgMAOQgKAPgOAKg");
	this.shape_194.setTransform(1130.75,594.95);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#FF9900").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_195.setTransform(1117.925,595.725);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#FF9900").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_196.setTransform(1102.525,595.85);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#FF9900").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_197.setTransform(1091.725,593.15);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#FF9900").s().p("AgIBLQgKgFgGgMQgFgLgBgQIAAgxIgNAAIAAgXIANAAIAAgmIAcAAIAAAmIAjAAIAAAXIgjAAIAAAwQAAAMAEAHQAFAHALABIAJgBQAEgBAEgDIAJAUQgGAEgHACQgHADgJAAQgNAAgKgGg");
	this.shape_198.setTransform(1084.15,594.1);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#FF9900").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_199.setTransform(1071.225,595.825);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#FF9900").s().p("ABQA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgUAAgIAKQgJALABARIAAA9IgcAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgRAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAJgDAMAAQAJAAAJACQAJADAIAHQAGAGAEALQADgHAGgHQAGgGAKgFQAKgEANAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_200.setTransform(1051.7,595.725);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#FF9900").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_201.setTransform(1036.275,593.15);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#FF9900").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_202.setTransform(1025.575,595.725);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#FF9900").s().p("AA6BUIgUgwIhLAAIgUAwIgdAAIBJinIAcAAIBICngAAcAOIgcg/IgbA/IA3AAg");
	this.shape_203.setTransform(1008.525,593.45);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#FF9900").s().p("AAQBrQgOgKgKgPQgLgOgIgVQgHgUgBgbQABgZAHgVQAIgUALgPQAKgPAOgKIATAAQgLAKgJAPQgLAPgEAUQgHAVAAAZQAAAaAHAVQAFAUAKAPQAJAPALAKg");
	this.shape_204.setTransform(994.1,594.95);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#FF9900").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_205.setTransform(972.925,595.725);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#FF9900").s().p("AgYBVQgKgCgGgDQgIgEgDgDIAMgSQAFADAJAEQAIADANAAIAMgBQAIgCAHgFQAGgEAEgHQAEgIABgMIAAgKQgEAFgFAGQgGAEgJAEQgIACgLAAQgTAAgNgHQgOgIgGgOQgIgNAAgTQABgTAHgOQAHgOANgIQANgIATAAQALABAJADQAJADAGAFQAFAGADAFIAAgUIAcAAIAABqQAAATgGAMQgGANgKAHQgJAHgMAEQgNAEgMAAQgMAAgKgDgAAAhAQgRgBgKALQgKAKgBAUQABATAKAKQAKALARAAQAQAAAKgIQAKgIACgRIAAgOQgCgRgKgJQgJgIgPAAIgCABg");
	this.shape_206.setTransform(957.05,598.35);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#FF9900").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg4QgFgFAAgIQAAgHAFgFQAEgEAHgBQAIABAEAEQAFAFAAAHQAAAIgFAFQgEAEgIAAQgHAAgEgEg");
	this.shape_207.setTransform(946.325,593.15);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#FF9900").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_208.setTransform(936.7071,595.8667);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#FF9900").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAGAIAJQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgEQAJgEAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgMgJgGQgJgHgOAAQgNAAgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_209.setTransform(923.06,595.85);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#FF9900").s().p("AhJBUIAAinIBBAAQAYAAATAKQASALALATQAKATAAAYQAAAagKASQgLATgSALQgTAKgYAAgAgtA7IAiAAQARAAANgHQANgIAHgNQAHgNABgSQgBgRgHgNQgHgNgNgIQgNgHgRAAIgiAAg");
	this.shape_210.setTransform(906.975,593.45);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#FF9900").s().p("AgeBWIAAhgIgNAAIAAgWIANAAIAAgHQAAgPAHgLQAFgKALgFQAIgFAOgBQAJAAAHACQAIADAFAEIgJAUIgGgDIgJgCQgMABgFAFQgFAHAAAKIAAAHIAjAAIAAAWIgjAAIAABgg");
	this.shape_211.setTransform(884.25,593.2);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#FF9900").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_212.setTransform(871.575,595.85);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#FF9900").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_213.setTransform(850.575,595.825);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#FF9900").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARAAQASAAALgKQAKgKAAgSQAAgRgKgKQgLgKgSAAQgRAAgLAKg");
	this.shape_214.setTransform(837.875,595.85);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#FF9900").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_215.setTransform(827.35,593.45);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#FF9900").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAGAIAJQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgEQAJgEAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgMgJgGQgJgHgOAAQgNAAgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_216.setTransform(816.86,595.85);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#FF9900").s().p("AAhBUIAAhCQAAgNgEgHQgFgHgGgDQgHgDgIAAQgRgBgIAKQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgDAMgBQAMABALAEQAMAFAHALQAIAMAAAUIAABFg");
	this.shape_217.setTransform(801.675,593.45);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#FF9900").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIANIgVAOQgFgIgJgEQgIgFgLABQgSAAgKAKQgKAKgBARQABASAKAKQAKAKASAAQALABAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_218.setTransform(787.625,595.85);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#FF9900").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_219.setTransform(773.225,595.825);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#FF9900").s().p("AhFBUIAAinIBTAAQAUAAAMAMQAMAMAAAVQAAAJgCAIQgDAIgGAFQALAGAGAKQAGAMAAAPQAAAOgGALQgGALgLAHQgLAGgPAAgAgpA8IA5AAQANAAAHgHQAHgIABgMQgBgNgHgHQgHgHgNgBIg5AAgAgpgOIAzAAQAKgBAGgGQAGgGAAgKQAAgKgGgHQgGgFgKAAIgzAAg");
	this.shape_220.setTransform(757.925,593.45);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#FF9900").s().p("AgIBLQgKgFgGgLQgGgMAAgPIAAgyIgOAAIAAgXIAOAAIAAgnIAdAAIAAAnIAiAAIAAAXIgiAAIAAAxQgBAMAEAGQAEAHAMABIAJgBQAFgCAEgCIAJAUQgHAEgHACQgHACgJAAQgOABgJgGg");
	this.shape_221.setTransform(716.8,624.5);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#FF9900").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_222.setTransform(703.775,626.125);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#FF9900").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIAKQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgDQAJgFAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOAAQgNgBgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_223.setTransform(688.56,626.25);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#FF9900").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_224.setTransform(674.6571,626.2667);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#FF9900").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIAKQAIAKADAMQAEAMgBAMIhiAAQACARALAJQAKAJAQAAQAMgBAJgDQAJgFAEgGIASAOQgJAMgOAFQgNAHgSAAQgTAAgOgIgAAlgMQgDgLgJgIQgJgGgOAAQgNgBgKAHQgJAHgEAMIBHAAIAAAAg");
	this.shape_225.setTransform(661.01,626.25);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#FF9900").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_226.setTransform(649.575,626.225);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#FF9900").s().p("AhABUIAAinIBEAAQASAAAOAIQAOAHAHAOQAIAOAAATQAAASgIAMQgHAOgOAIQgOAIgSgBIgnAAIAAAugAgjAPIAjAAQARgBAKgJQAKgKAAgRQAAgRgKgKQgKgKgRgBIgjAAg");
	this.shape_227.setTransform(637.075,623.85);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#FF9900").s().p("AghANIAAgZIBDAAIAAAZg");
	this.shape_228.setTransform(675.4,610.65);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#FF9900").s().p("AggBQQgNgGgHgIQgJgJgFgHIAVgRQAGALAMAIQAKAHARAAQASABALgKQALgIAAgPQgBgLgFgHQgFgHgJgDQgJgDgKAAIgIABIgIABIgOgNIAxgtIhKAAIAAgZIBsAAIAAAZIgpAlQAPAAAMAGQANAHAGAKQAIALAAASQAAAQgIANQgJAOgOAGQgPAIgVAAQgSgBgOgFg");
	this.shape_229.setTransform(697.35,593.65);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#FF9900").s().p("Ag6BVIAAgYIBDhAQAKgJAEgIQAFgIAAgGQAAgLgHgHQgHgGgNgBQgLABgKAFQgKAGgIAKIgVgPQALgQAPgIQAQgIARAAQAPAAANAFQANAGAHALQAHALABAQQAAALgGALQgFALgOAMIg1AzIBSAAIAAAYg");
	this.shape_230.setTransform(682.825,593.325);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#FF9900").s().p("AgkBMQgQgKgJgUQgKgTAAgbQAAgaAKgTQAJgUAQgLQAQgKAUgBQAVABAQAKQAQALAJAUQAJATABAaQgBAbgJATQgJAUgQAKQgQAMgVAAQgUAAgQgMgAgfgsQgMAQAAAcQAAAdAMAQQALAPAUAAQAVAAALgPQAMgQAAgdQAAgcgMgQQgLgPgVAAQgUAAgLAPg");
	this.shape_231.setTransform(667.825,593.5);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#FF9900").s().p("Ag6BVIAAgYIBDhAQAKgJAEgIQAFgIAAgGQAAgLgHgHQgHgGgNgBQgLABgKAFQgKAGgIAKIgVgPQALgQAPgIQAQgIARAAQAPAAANAFQANAGAHALQAHALABAQQAAALgGALQgFALgOAMIg1AzIBSAAIAAAYg");
	this.shape_232.setTransform(652.825,593.325);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#0081FB").s().p("AAjC7IgHgCIgEgCIAAgGQgIgTgRg3IgWhBIAABjIgBAuIgDACIgHACQgEABgCgBQgDgCgGAAIgMACIgIAAIgJgBQgFgBgCAAIgCAAIgDABQgBAAAAAAQAAAAAAgBQgBAAAAAAQAAgBAAAAIAAgaIgCg/IgBhEIgBgsIgBgmIABg3IABgyQAAgVACgDIAFAAIAKAAIAGAAIAtgCIABABIAAABIABADIABABIABACIABADIAtCUIAAg+IAAgQIAAgdIAAgeIABgOIABgCIACgEIAAgBIACgBIAsACIAFAAIALAAIAGAAQABADAAAVIACAyIAAA3IgBAmIgBAsIgBBEIgCA/IAAAaQAAAAAAABQAAAAgBAAQAAABAAAAQAAAAgBAAIgDgBIgCAAQgCAAgFABIgJABIgIAAIgLgCQgHAAgDACIgDAAIgDAAg");
	this.shape_233.setTransform(833.225,544.325);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#0081FB").s().p("AhCC5IgTgVIAAhiIAAiBIAAhjIAAgIIAQgOIABAAIAHAAIAwAAIAvAAQAVAAAFABIAJADIAHAGIAFAFIACACIAEA4IAAAWIgBC3IABAAIgBAZIgBAgQgBAPgBAEIgFAGIgGAHQgEACgCAAgAgGh4QgKAAAAAGIAADmQAAAGAGAAIAMgDQAJgDAHAAQAAAAAAAAQABAAAAAAQAAgBAAAAQAAgBAAgBIAAgGIAAgHIgBgEIAAgBIABAAIgBAAIAAjHIgBgJQAAgEgCgBQgKgCgIAAIgDAAg");
	this.shape_234.setTransform(811.0375,544.1625);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#0081FB").s().p("AARC5IgCAAIgMAAIgGABIgHAAQgFAAgDgBIgBAAIgIAAIgBAAIghAAIAAgMIAAgDIABgGIABgGIgBgFIgBgFIAAgJIABgIIAAgEIAdAAIgChVIgBg8IgBguIABg/IgdAAIAAgDIAAgHIgBgIIgBgGIAAgGIABgGIAAgFIAAgDIAAgDIAAgFIAAgEIAAgCIAiAAIAEAAIAKAAIAQAAIBAABIABADIABAIIAAAJIgCAGQAAAAAAABQAAAAAAABQAAAAAAABQAAABAAAAIAAAHIABAGIABACIAAAMIgfAAIAAARIAAAEIAAAQIAABiIgBB3IAfgBIAAACIAAAFIAAAEIAAAEIAAAGIABAFIgBAFIAAAHIgBAJIAAAIIAAAEIgkAAIgGABIgFgBg");
	this.shape_235.setTransform(791.9625,544.575);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#0081FB").s().p("AAQC6QgDgCgGAAIgKACIgIAAIgIgBQgDgBgCAAIgCAAIgDABQAAAAgBAAQAAAAAAgBQAAAAAAAAQAAgBAAAAIgBgbIgChBIgBhEIgBgpQgBgmAAg8IhAAAIAAgQIABgDIABgHIAAgHIgBgGIgBgGIAAgKIABgJIAAgEIBDgBIAFAAIAKAAIAQAAIBlAAIAAACIAAAGIAAAGIAAAEIAAAGIABAFIgBAFIAAAIIgBALIAAALIAAAFIhBAAIAAAKIAAAQIABBaIABBxIAAAxIAAAUIgCABIgGACIgGABIgGAAg");
	this.shape_236.setTransform(771.45,544.425);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#0081FB").s().p("AAzC8QgBgCgFgTIgLgxIhFAAIgLAwQgEASgCACQgDABgFAAIgMgDIgPgDQgGAAgEACIgEABIgCgBIgBgCIgCgDIgCgBQAAAAAAAAQAAAAAAgBQgBAAAAAAQAAAAAAgBIAAgDIAAgEIABgDIAAgCIAGgjIANhTIANhQIAGgnIACgGIAEgIIAEgRIAGggIAFggIAEgQQABgBANgBQAMgCAQAAQAPAAANABQAMABACACIAMA6IAZB4IAYB3IAKA1IAAABIgBADIgCAFIgDAEIgGACIgHABIgEABIgCACIgCACIgJACIgNACQgHAAgDgCgAgGgPIgPBGIApAAIgPhGIgFgeg");
	this.shape_237.setTransform(746.5625,544.2688);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#0081FB").s().p("AglC5IglAAIgTgVIAAhiIAAiBIABhkIAAgIIAPgNIACAAIA1AAIA5AAQAaAAAGAAQAFACAEAIIAJATIAGATIADAIIAAAnIgCAAIgFAAIgFABIgEAAIgQABIgVgBIgNgCIAAgEIAAgJIAAgKQAAgBAAgBQgBgBAAAAQAAgBAAAAQAAAAgBgBIgIgBIgOAAIgJAAIgFABIgGAAIgFAAIgDAAIAADqQAAAEAFABIALAAIAMgCQALgDAGAAQABAAAAAAQAAAAAAAAQAAgBABAAQAAAAAAgBIAAgFIgBgGIAAgFIAAgCQAAAAAAgBQAAAAABAAQAAAAAAAAQABAAAAAAIAFAAIADAAIAKAAIAIgBIAJAAIAOAAIAPAAIAGAAIAAAHIgBAPIgBARQgBAJgBACIgHAKIgLANIgKANQgFAFgCAAg");
	this.shape_238.setTransform(722.3625,544.5);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#0081FB").s().p("AhBC5IgTgVIAAhiIAAiAIABhkIAAgIIAIgOIACAAIAdAAIAYAAIAFANIAAA4IAAABIAAARIAADVQAAAGAFAAIAKgDQAIgDAIAAQAAAAAAAAQABAAAAgBQAAAAAAAAQAAgBAAgBIAAgGIgBgHIAAgEIAAgBIAAAAIgBjHIAAgDIAAhGIAIgIIAcAAIASABQAIADACAEIACAJIAEA5IAAAWIgBC2IABAAIgBAaIgBAgQgBAPgBAEIgFAGIgGAGQgEADgCAAg");
	this.shape_239.setTransform(700.7125,544.35);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#0081FB").s().p("AgWC5Ig1AAIgYAAIAAgIIgBgRIgBgSIAAgLIgCgKIgBgGIAAgDIABgBIACAAIALAAIAMAAQAGgBABgBIABgjIAAhKIAAhJQAAghgBgCQgCgBgEABIgJAAIgLABIgHgBQgBgBAAgGIgBgOIABgPIABgJIACgMQAAgHABgFQACgFAGgBQA9gDA7ACIAvABIAFAEIAKAKIAJAMQAFAGABAEQABAFAAAUIAAArIAAApIgBASIABAwIABAZIAAAlIABAjIgBARIgIAKIgMAQIgJAJIgDABIgBACIgCADQgCABgGABIgeAAIg3AAgAAIh1IgCABIgBABIgBACIgBAAIADA0IgCBOIgBAAIAEBlIAQgHIACgBIADgEIAEgEIACgEIAAgRIAAgeIAAgFIAAhgIAAgQIAAgEIAAgVIAAgHIgEgDIgHgHIgIgGIgGgDIgBAAIAAAAg");
	this.shape_240.setTransform(677.75,544.56);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#0081FB").s().p("AARC7IgrAAIgGAAIgEAAIgIAAIAAgBIgPABIgHAAIgKgBIgGgBIgCABIgEAAQAAAAAAAAQgBgBAAAAQAAAAAAAAQAAgBAAAAIAAgbIgCg+IgBhEIgCgsIAAgmIAAg3IACgxIACgYQACgCAbgBIA+AAIA+ABQAbABACABIACAKIAAAPIgBAKIgBAFIgBADIAAADIACAKIACAMIgBAHIgVABIgqABIgjAAIgPABIAAAYIAAA4IAFAAIAdAAIAcAAQAMAAABABIAAAFIgBAIIAAAJIAAAEIgBACIABACIAAAEIAAAGQAAAAAAABQAAAAAAABQgBAAAAAAQAAABAAAAQgBAAAAAAQAAABAAAAQAAABAAAAQAAABAAABIABAGIACAEQAAAAAAAAQABABAAAAQAAAAgBABQAAAAAAAAIgDADIgDABIgMAAIgaAAIgaAAIgGAAIAABUIAJgBIAqAAIAnAAIARABIABAFIgBAJIAAAIIgBAFIgBACIAAADIACADIAAAGIgCADIgBAEIABAGIACAEQAAAAAAABQAAAAAAAAQAAABAAAAQAAAAAAABIgDACIgDABIgVAAIgrAAg");
	this.shape_241.setTransform(653.8,544.475);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#000000").s().p("AgKALQgEgEAAgHQAAgGAEgEQAEgEAGAAQAHAAAEAEQAEAEAAAGQAAAHgEAEQgEAEgHAAQgGAAgEgEg");
	this.shape_242.setTransform(1283.075,466.475);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_243.setTransform(1277.075,461.575);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_244.setTransform(1264.56,461.6);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_245.setTransform(1254.3,459.2);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_246.setTransform(1248.3,459.2);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_247.setTransform(1237.81,461.6);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHALAAIAKgBQAFgBADgCIAJAUQgFAEgIACQgHACgJABQgOgBgJgFg");
	this.shape_248.setTransform(1225.95,459.85);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#000000").s().p("AgvBWIgLgDIAHgXIAFACIAFAAQAGAAAFgDQAGgEACgGIADgFIADgHIACgFIg2h3IAdAAIAnBXIAohXIAdAAIhDCTQgFAOgKAHQgLAHgNAAIgKgCg");
	this.shape_249.setTransform(1212.85,464.375);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_250.setTransform(1200.925,461.575);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_251.setTransform(1188.225,461.6);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAEAHALAAIAKgBQAEgBAEgCIAJAUQgFAEgIACQgHACgJABQgNgBgKgFg");
	this.shape_252.setTransform(1176.1,459.85);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_253.setTransform(1163.9071,461.6167);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_254.setTransform(1144.75,459.2);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_255.setTransform(1134.175,461.575);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f("#000000").s().p("AghA5QgMgFgHgMQgIgMAAgUIAAhEIAcAAIAABBQAAANAEAIQAEAHAHADQAHADAHAAQARAAAJgJQAJgJABgSIAAg/IAcAAIAAB3IgcAAIAAgVQgDAGgGAFQgFAFgJAEQgJADgLAAQgMAAgLgEg");
	this.shape_256.setTransform(1119.375,461.725);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_257.setTransform(1104.5571,461.6167);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_258.setTransform(1095.125,458.9);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#000000").s().p("AgOA8Ig2h3IAdAAIAnBWIAohWIAdAAIg2B3g");
	this.shape_259.setTransform(1084.6,461.6);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_260.setTransform(1060.725,461.575);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_261.setTransform(1037.7071,461.6167);

	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_262.setTransform(1023.725,461.575);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f("#000000").s().p("AAiA8IgihWIghBWIgeAAIgvh3IAdAAIAjBVIAihVIAaAAIAiBVIAhhVIAfAAIgwB3g");
	this.shape_263.setTransform(996.1,461.6);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_264.setTransform(978.175,461.6);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_265.setTransform(966.475,461.575);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f("#000000").s().p("AgYBVQgJgCgIgEQgGgDgEgEIAMgSQAGAFAIACQAIAEAMAAIAOgCQAHgBAGgEQAHgFAEgIQAEgHABgNIAAgJQgDAFgGAFQgGAFgJADQgJADgLAAQgSABgNgIQgNgIgIgOQgGgNgBgTQAAgTAIgOQAHgOAOgIQANgHARgBQAMAAAJAEQAJAEAGAFQAFAFADAFIAAgUIAbAAIAABrQAAASgFAMQgGAMgJAIQgLAHgMAEQgMADgMABQgNgBgJgCgAAAhAQgRAAgKAKQgKAKgBAUQABATAKAKQAKALASAAQAPAAAKgIQAKgIACgRIAAgNQgCgSgKgIQgJgJgPAAIgCABg");
	this.shape_266.setTransform(953.3,464.1);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f("#000000").s().p("AglBNQgNgHgHgOQgIgOABgTQAAgTAGgNQAIgOANgIQANgIASAAQALAAAJADQAJADAFAFQAGAFADAGIAAhDIAcAAIAACnIgcAAIAAgUQgDAFgFAFQgFAFgJAEQgJADgMAAQgRAAgOgIgAgbgGQgLAJABAUQAAATAKALQAKAKARAAQARAAAKgIQAJgJABgRIAAgNQgBgQgJgIQgKgJgRAAQgRAAgKALg");
	this.shape_267.setTransform(928.65,459.325);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_268.setTransform(913.575,461.475);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_269.setTransform(898.275,461.575);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f("#000000").s().p("AgMAbIAAAAIgBAAIgBgBIAAgBIABgBQAFgFADgFQACgGABgFQgGgBgDgDQgDgEAAgGQAAgHAEgEQAEgEAGgBQAHABAEAEQAEAEAAAHQAAAHgCAGQgCAHgGAHQgFAGgLAFg");
	this.shape_270.setTransform(879.275,467.7);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_271.setTransform(869.0571,461.6167);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_272.setTransform(855.41,461.6);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_273.setTransform(845.15,459.2);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f("#000000").s().p("AgvBWIgLgDIAHgXIAFACIAGAAQAFAAAGgDQAEgEAEgGIACgFIADgHIACgFIg3h3IAfAAIAmBXIAohXIAeAAIhECTQgGAOgJAHQgKAHgOAAIgKgCg");
	this.shape_274.setTransform(834.9,464.375);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgFgKgBgRIAAgxIgOAAIAAgYIAOAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAEAHALAAIAKgBQAEgBAEgCIAJAUQgFAEgIACQgHACgJABQgNgBgKgFg");
	this.shape_275.setTransform(822.85,459.85);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_276.setTransform(810.6571,461.6167);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f("#000000").s().p("AAiA8IgihWIghBWIgeAAIgvh3IAdAAIAjBVIAihVIAaAAIAiBVIAhhVIAfAAIgwB3g");
	this.shape_277.setTransform(782.8,461.6);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_278.setTransform(765.06,461.6);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_279.setTransform(749.875,461.475);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_280.setTransform(725.86,461.6);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_281.setTransform(714.425,461.575);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_282.setTransform(701.725,461.6);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_283.setTransform(691.2,459.2);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f("#000000").s().p("AhBBVIAAinIAcAAIAAAUQADgFAFgFQAGgFAJgEQAIgDAMAAQATAAANAIQANAHAHAOQAHAOABATQgBATgHANQgGAOgOAIQgNAIgTAAQgLAAgIgDQgJgDgGgFQgGgFgDgGIAABDgAgZg2QgKAIgCASIAAANQACARAKAIQAKAIAPAAQASAAAKgLQAKgJABgUQgBgTgKgLQgKgKgSAAIgBAAQgPAAgJAIg");
	this.shape_284.setTransform(680.5,463.875);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f("#000000").s().p("AAhA8IghgnIggAnIgjAAIAzg8Igzg7IAjAAIAgAnIAhgnIAiAAIgyA7IAyA8g");
	this.shape_285.setTransform(665.05,461.6);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_286.setTransform(651.71,461.6);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f("#000000").s().p("AgMAbIAAAAIgBAAIgBgBIAAgBIABgBQAFgFADgFQACgGABgFQgGgBgDgDQgDgEAAgGQAAgHAEgEQAEgEAGgBQAHABAEAEQAEAEAAAHQAAAHgCAGQgCAHgGAHQgFAGgLAFg");
	this.shape_287.setTransform(1815.675,433.5);

	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_288.setTransform(1804.875,427.275);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_289.setTransform(1792.725,427.375);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_290.setTransform(1780.125,427.375);

	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_291.setTransform(1765.51,427.4);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_292.setTransform(1755.25,425);

	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_293.setTransform(1732.775,427.4);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgNAAIAAgYIANAAIAAglIAdAAIAAAlIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAFAHALAAIAJgBQAEgBAFgCIAJAUQgHAEgHACQgHACgJABQgOgBgJgFg");
	this.shape_294.setTransform(1720.65,425.65);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_295.setTransform(1698.825,427.375);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_296.setTransform(1686.31,427.4);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f("#000000").s().p("AgYBVQgKgCgGgDQgHgEgFgEIAOgSQAEAFAJACQAIAEANAAIAMgCQAIgBAHgEQAGgFAEgIQAEgHAAgNIAAgJQgDAFgFAFQgGAFgJAEQgJACgKAAQgTABgNgIQgOgIgGgOQgIgNAAgTQABgTAHgOQAIgOAMgIQANgHATgBQALAAAJAEQAJAEAFAFQAGAFACAFIAAgUIAcAAIAABrQAAASgFAMQgGAMgKAIQgKAHgLAEQgNADgMABQgMgBgKgCgAAAhAQgRAAgKAKQgKAKgBAUQABATAKAKQAKALARAAQAQAAAKgJQAKgHABgRIAAgNQgBgSgKgIQgJgJgPAAIgCABg");
	this.shape_297.setTransform(1670.65,429.9);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_298.setTransform(1655.375,427.375);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_299.setTransform(1640.76,427.4);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#000000").s().p("ABQA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgTAAgIAKQgJALAAARIAAA9IgbAAIAAhBQAAgNgEgHQgEgIgHgDQgHgDgIAAQgRAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAGgFQAFgFAJgEQAJgDAMAAQAJAAAJACQAJADAIAHQAGAGAEALQADgHAGgHQAGgGAKgFQAJgEAOAAQAMAAAMAEQALAFAHAMQAIAMAAAUIAABEg");
	this.shape_300.setTransform(1609.05,427.275);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_301.setTransform(1589.075,427.375);

	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_302.setTransform(1567.175,425);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#000000").s().p("AgKALQgEgEAAgHQAAgGAEgEQAEgEAGAAQAHAAAEAEQAEAEAAAGQAAAHgEAEQgEAEgHAAQgGAAgEgEg");
	this.shape_303.setTransform(1549.275,432.275);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f("#000000").s().p("AhBBVIAAinIAcAAIAAAUQADgFAFgFQAGgFAJgEQAIgDAMAAQATAAAMAIQANAHAIAOQAHAOABATQgBATgGANQgIAOgNAIQgNAIgTAAQgLAAgIgDQgJgDgGgFQgGgFgDgGIAABDgAgZg2QgKAIgCASIAAANQACARAKAIQAKAIAPAAQASAAAKgLQAKgJABgUQgBgTgKgLQgKgKgSAAIgBAAQgPAAgJAIg");
	this.shape_304.setTransform(1538.45,429.675);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_305.setTransform(1522.625,427.4);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBARIAABAIgcAAIAAinIAcAAIAABEQADgFAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_306.setTransform(1507.175,425);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_307.setTransform(1492.8571,427.4167);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_308.setTransform(1479.025,427.4);

	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAglIAcAAIAAAlIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAEAHALAAIAKgBQAEgBAEgCIAJAUQgFAEgIACQgHACgJABQgNgBgKgFg");
	this.shape_309.setTransform(1466.9,425.65);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_310.setTransform(1454.125,427.4);

	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBARIAABAIgcAAIAAinIAcAAIAABEQADgFAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_311.setTransform(1438.675,425);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f("#000000").s().p("AhABUIAAinIBEAAQASAAAOAHQAOAIAHAOQAIAOAAASQAAATgIANQgHANgOAIQgOAHgSABIgnAAIAAAtgAgjAOIAjAAQARAAAKgKQAKgJAAgSQAAgQgKgKQgKgKgRgBIgjAAg");
	this.shape_312.setTransform(1423.475,425);

	this.shape_313 = new cjs.Shape();
	this.shape_313.graphics.f("#000000").s().p("AglBNQgNgHgHgOQgIgOAAgTQAAgTAHgNQAHgOANgIQAOgIASAAQALAAAJADQAJADAGAFQAFAFADAGIAAhDIAdAAIAACnIgdAAIAAgUQgCAFgGAFQgGAFgIAEQgJADgLAAQgTAAgNgIgAgbgGQgLAJAAAUQABATAJALQALAKARAAQARAAAJgIQAKgJABgRIAAgNQgBgQgKgIQgJgJgRAAQgRAAgKALg");
	this.shape_313.setTransform(1395.45,425.125);

	this.shape_314 = new cjs.Shape();
	this.shape_314.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_314.setTransform(1380.375,427.275);

	this.shape_315 = new cjs.Shape();
	this.shape_315.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_315.setTransform(1365.075,427.375);

	this.shape_316 = new cjs.Shape();
	this.shape_316.graphics.f("#000000").s().p("AgMAbIAAAAIgBAAIgBgBIAAgBIABgBQAFgFADgFQACgGABgFQgGgBgDgDQgDgEAAgGQAAgHAEgEQAEgEAGgBQAHABAEAEQAEAEAAAHQAAAHgCAGQgCAHgGAHQgFAGgLAFg");
	this.shape_316.setTransform(1343.075,433.5);

	this.shape_317 = new cjs.Shape();
	this.shape_317.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_317.setTransform(1332.8571,427.4167);

	this.shape_318 = new cjs.Shape();
	this.shape_318.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgFgKgBgRIAAgxIgNAAIAAgYIANAAIAAglIAcAAIAAAlIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAFAHALAAIAJgBQAFgBAEgCIAJAUQgHAEgHACQgHACgJABQgNgBgKgFg");
	this.shape_318.setTransform(1321.4,425.65);

	this.shape_319 = new cjs.Shape();
	this.shape_319.graphics.f("#000000").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIAMIgVAPQgFgIgJgEQgIgEgLgBQgSABgKAKQgKAKgBARQABASAKAKQAKAKASABQALAAAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_319.setTransform(1309.475,427.4);

	this.shape_320 = new cjs.Shape();
	this.shape_320.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_320.setTransform(1295.16,427.4);

	this.shape_321 = new cjs.Shape();
	this.shape_321.graphics.f("#000000").s().p("AgeBXIAAhgIgOAAIAAgYIAOAAIAAgFQABgQAFgKQAGgLAKgFQAJgGAOAAQAJAAAHADQAIACAGAEIgKAUIgHgEIgJgBQgLAAgGAHQgDAFAAAMIAAAFIAjAAIgBAYIgiAAIAABgg");
	this.shape_321.setTransform(1283.45,424.75);

	this.shape_322 = new cjs.Shape();
	this.shape_322.graphics.f("#000000").s().p("AgeBXIAAhgIgOAAIAAgYIAOAAIAAgFQABgQAFgKQAGgLAKgFQAKgGANAAQAJAAAHADQAHACAHAEIgKAUIgHgEIgJgBQgLAAgGAHQgDAFAAAMIAAAFIAjAAIgBAYIgiAAIAABgg");
	this.shape_322.setTransform(1273.55,424.75);

	this.shape_323 = new cjs.Shape();
	this.shape_323.graphics.f("#000000").s().p("Ag+BUIAAinIB8AAIAAAXIhfAAIAAAzIBNAAIAAAWIhNAAIAAAvIBfAAIAAAYg");
	this.shape_323.setTransform(1260.7,425);

	this.shape_324 = new cjs.Shape();
	this.shape_324.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_324.setTransform(1236.625,427.375);

	this.shape_325 = new cjs.Shape();
	this.shape_325.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_325.setTransform(1224.11,427.4);

	this.shape_326 = new cjs.Shape();
	this.shape_326.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAglIAdAAIAAAlIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHAMAAIAJgBQAFgBAEgCIAJAUQgHAEgHACQgHACgJABQgOgBgJgFg");
	this.shape_326.setTransform(1212.25,425.65);

	this.shape_327 = new cjs.Shape();
	this.shape_327.graphics.f("#000000").s().p("AgeBXIAAhgIgNAAIAAgYIANAAIAAgFQABgQAFgKQAGgLALgFQAJgGANAAQAJAAAHADQAHACAHAEIgJAUIgIgEIgJgBQgLAAgGAHQgDAFAAAMIAAAFIAiAAIAAAYIgiAAIAABgg");
	this.shape_327.setTransform(1202.25,424.75);

	this.shape_328 = new cjs.Shape();
	this.shape_328.graphics.f("#000000").s().p("AA6BUIgUgvIhLAAIgUAvIgdAAIBJinIAcAAIBICngAAcANIgcg/IgbA/IA3AAg");
	this.shape_328.setTransform(1188.625,425);

	this.shape_329 = new cjs.Shape();
	this.shape_329.graphics.f("#000000").s().p("AgMAbIAAAAIgBAAIgBgBIAAgBIABgBQAFgFADgFQACgGABgFQgGgBgDgDQgDgEAAgGQAAgHAEgEQAEgEAGgBQAHABAEAEQAEAEAAAHQAAAHgCAGQgCAHgGAHQgFAGgLAFg");
	this.shape_329.setTransform(1164.475,433.5);

	this.shape_330 = new cjs.Shape();
	this.shape_330.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_330.setTransform(1154.11,427.4);

	this.shape_331 = new cjs.Shape();
	this.shape_331.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAglIAdAAIAAAlIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHALAAIAKgBQAFgBADgCIAJAUQgFAEgIACQgHACgJABQgOgBgJgFg");
	this.shape_331.setTransform(1142.25,425.65);

	this.shape_332 = new cjs.Shape();
	this.shape_332.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_332.setTransform(1129.325,427.375);

	this.shape_333 = new cjs.Shape();
	this.shape_333.graphics.f("#000000").s().p("ABQA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgTAAgIAKQgJALAAARIAAA9IgbAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgSAAgJAJQgJAJAAASIAAA/IgdAAIAAh3IAdAAIAAAVQACgGAGgFQAFgFAJgEQAIgDANAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAJgFQAKgEAOAAQAMAAAMAEQALAFAIAMQAHAMAAAUIAABEg");
	this.shape_333.setTransform(1109.8,427.275);

	this.shape_334 = new cjs.Shape();
	this.shape_334.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_334.setTransform(1094.375,424.7);

	this.shape_335 = new cjs.Shape();
	this.shape_335.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_335.setTransform(1083.675,427.275);

	this.shape_336 = new cjs.Shape();
	this.shape_336.graphics.f("#000000").s().p("AA6BUIgUgvIhLAAIgUAvIgdAAIBJinIAcAAIBICngAAcANIgcg/IgbA/IA3AAg");
	this.shape_336.setTransform(1066.625,425);

	this.shape_337 = new cjs.Shape();
	this.shape_337.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_337.setTransform(1038.06,427.4);

	this.shape_338 = new cjs.Shape();
	this.shape_338.graphics.f("#000000").s().p("AgOBSQgJgEgGgFQgFgFgDgFIAAAUIgcAAIAAinIAcAAIAABDQAEgGAFgFQAGgFAJgDQAIgDALAAQATAAANAIQANAIAHAOQAHANABATQgBATgHAOQgHAOgNAHQgOAIgSAAQgMAAgIgDgAgZgJQgKAIgCARIAAANQACASAKAIQAKAJAPgBQASAAAKgKQAKgLABgTQgBgUgKgJQgKgLgSAAQgPAAgKAIg");
	this.shape_338.setTransform(1022.85,425.125);

	this.shape_339 = new cjs.Shape();
	this.shape_339.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_339.setTransform(1007.025,427.4);

	this.shape_340 = new cjs.Shape();
	this.shape_340.graphics.f("#000000").s().p("AglBNQgNgHgHgOQgIgOAAgTQAAgTAIgNQAHgOAMgIQAOgIASAAQALAAAJADQAJADAGAFQAFAFADAGIAAhDIAdAAIAACnIgdAAIAAgUQgCAFgGAFQgGAFgIAEQgJADgLAAQgTAAgNgIgAgbgGQgLAJAAAUQABATAJALQALAKARAAQARAAAJgIQAKgJABgRIAAgNQgBgQgKgIQgJgJgRAAQgRAAgKALg");
	this.shape_340.setTransform(991.35,425.125);

	this.shape_341 = new cjs.Shape();
	this.shape_341.graphics.f("#000000").s().p("AA6BUIgUgvIhLAAIgUAvIgdAAIBJinIAcAAIBICngAAcANIgcg/IgbA/IA3AAg");
	this.shape_341.setTransform(975.325,425);

	this.shape_342 = new cjs.Shape();
	this.shape_342.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBARIAABAIgcAAIAAinIAcAAIAABEQADgFAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_342.setTransform(946.575,425);

	this.shape_343 = new cjs.Shape();
	this.shape_343.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAglIAdAAIAAAlIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHALAAIAKgBQAFgBADgCIAKAUQgGAEgIACQgHACgJABQgOgBgJgFg");
	this.shape_343.setTransform(933.8,425.65);

	this.shape_344 = new cjs.Shape();
	this.shape_344.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_344.setTransform(925.175,424.7);

	this.shape_345 = new cjs.Shape();
	this.shape_345.graphics.f("#000000").s().p("AAiA8IgihWIghBWIgeAAIgwh3IAfAAIAiBVIAihVIAZAAIAjBVIAihVIAdAAIgvB3g");
	this.shape_345.setTransform(910.45,427.4);

	this.shape_346 = new cjs.Shape();
	this.shape_346.graphics.f("#000000").s().p("AgYBVQgJgCgIgDQgHgEgEgEIAOgSQAEAFAJACQAIAEAMAAIAOgCQAHgBAGgEQAHgFAEgIQAEgHAAgNIAAgJQgDAFgFAFQgGAFgJAEQgJACgLAAQgSABgNgIQgNgIgIgOQgGgNAAgTQgBgTAIgOQAIgOANgIQANgHARgBQAMAAAJAEQAJAEAFAFQAGAFACAFIAAgUIAcAAIAABrQABASgGAMQgGAMgJAIQgLAHgMAEQgMADgMABQgNgBgJgCgAAAhAQgRAAgKAKQgKAKAAAUQAAATAKAKQAKALARAAQAQAAAKgJQAKgHABgRIAAgNQgBgSgKgIQgJgJgPAAIgCABg");
	this.shape_346.setTransform(878.8,429.9);

	this.shape_347 = new cjs.Shape();
	this.shape_347.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_347.setTransform(863.425,427.275);

	this.shape_348 = new cjs.Shape();
	this.shape_348.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_348.setTransform(852.675,424.7);

	this.shape_349 = new cjs.Shape();
	this.shape_349.graphics.f("#000000").s().p("AAaBUIgngyIgRAQIAAAiIgdAAIAAinIAdAAIAABiIAzgyIAnAAIg3AzIA3BEg");
	this.shape_349.setTransform(843.7,425);

	this.shape_350 = new cjs.Shape();
	this.shape_350.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_350.setTransform(831.975,427.375);

	this.shape_351 = new cjs.Shape();
	this.shape_351.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_351.setTransform(819.275,427.4);

	this.shape_352 = new cjs.Shape();
	this.shape_352.graphics.f("#000000").s().p("AAiA8IgihWIghBWIgeAAIgvh3IAdAAIAjBVIAihVIAaAAIAiBVIAhhVIAfAAIgwB3g");
	this.shape_352.setTransform(801.25,427.4);

	this.shape_353 = new cjs.Shape();
	this.shape_353.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_353.setTransform(770.26,427.4);

	this.shape_354 = new cjs.Shape();
	this.shape_354.graphics.f("#000000").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIAMIgVAPQgFgIgJgEQgIgEgLgBQgSABgKAKQgKAKgBARQABASAKAKQAKAKASABQALAAAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_354.setTransform(755.925,427.4);

	this.shape_355 = new cjs.Shape();
	this.shape_355.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_355.setTransform(741.425,427.275);

	this.shape_356 = new cjs.Shape();
	this.shape_356.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_356.setTransform(726.21,427.4);

	this.shape_357 = new cjs.Shape();
	this.shape_357.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_357.setTransform(715.675,424.7);

	this.shape_358 = new cjs.Shape();
	this.shape_358.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_358.setTransform(708.225,427.375);

	this.shape_359 = new cjs.Shape();
	this.shape_359.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_359.setTransform(695.71,427.4);

	this.shape_360 = new cjs.Shape();
	this.shape_360.graphics.f("#000000").s().p("AhBBVIAAinIAcAAIAAAUQADgFAFgFQAGgFAJgEQAIgDAMAAQATAAANAIQANAHAHAOQAHAOABATQgBATgHANQgGAOgOAIQgNAIgTAAQgLAAgIgDQgJgDgGgFQgGgFgDgGIAABDgAgZg2QgKAIgCASIAAANQACARAKAIQAKAIAPAAQASAAAKgLQAKgJABgUQgBgTgKgLQgKgKgSAAIgBAAQgPAAgJAIg");
	this.shape_360.setTransform(680.5,429.675);

	this.shape_361 = new cjs.Shape();
	this.shape_361.graphics.f("#000000").s().p("AAhA8IghgnIggAnIgjAAIAzg8Igzg7IAjAAIAgAnIAhgnIAiAAIgyA7IAyA8g");
	this.shape_361.setTransform(665.05,427.4);

	this.shape_362 = new cjs.Shape();
	this.shape_362.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_362.setTransform(651.71,427.4);

	this.shape_363 = new cjs.Shape();
	this.shape_363.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_363.setTransform(1811.41,393.2);

	this.shape_364 = new cjs.Shape();
	this.shape_364.graphics.f("#000000").s().p("AgOA8Ig2h3IAdAAIAnBWIAohWIAdAAIg2B3g");
	this.shape_364.setTransform(1797.85,393.2);

	this.shape_365 = new cjs.Shape();
	this.shape_365.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_365.setTransform(1783.725,393.175);

	this.shape_366 = new cjs.Shape();
	this.shape_366.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_366.setTransform(1768.925,390.8);

	this.shape_367 = new cjs.Shape();
	this.shape_367.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_367.setTransform(1745.825,390.8);

	this.shape_368 = new cjs.Shape();
	this.shape_368.graphics.f("#000000").s().p("AgMAbIAAAAIgBAAIgBgBIAAgBIABgBQAFgFADgFQACgGABgFQgGgBgDgDQgDgEAAgGQAAgHAEgEQAEgEAGgBQAHABAEAEQAEAEAAAHQAAAHgCAGQgCAHgGAHQgFAGgLAFg");
	this.shape_368.setTransform(1727.325,399.3);

	this.shape_369 = new cjs.Shape();
	this.shape_369.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHALAAIAKgBQAFgBADgCIAJAUQgFAEgIACQgHACgJABQgOgBgJgFg");
	this.shape_369.setTransform(1719.15,391.45);

	this.shape_370 = new cjs.Shape();
	this.shape_370.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_370.setTransform(1706.225,393.175);

	this.shape_371 = new cjs.Shape();
	this.shape_371.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_371.setTransform(1691.425,390.8);

	this.shape_372 = new cjs.Shape();
	this.shape_372.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHALAAIAKgBQAFgBADgCIAJAUQgFAEgIACQgHACgJABQgOgBgJgFg");
	this.shape_372.setTransform(1678.65,391.45);

	this.shape_373 = new cjs.Shape();
	this.shape_373.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_373.setTransform(1653.16,393.2);

	this.shape_374 = new cjs.Shape();
	this.shape_374.graphics.f("#000000").s().p("AglBNQgNgHgHgOQgIgOAAgTQABgTAGgNQAHgOANgIQAOgIASAAQALAAAJADQAJADAGAFQAFAFADAGIAAhDIAcAAIAACnIgcAAIAAgUQgCAFgGAFQgGAFgIAEQgJADgMAAQgRAAgOgIgAgbgGQgLAJAAAUQAAATALALQAKAKARAAQAQAAALgIQAJgJABgRIAAgNQgBgQgJgIQgKgJgRAAQgRAAgKALg");
	this.shape_374.setTransform(1637.75,390.925);

	this.shape_375 = new cjs.Shape();
	this.shape_375.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_375.setTransform(1627.325,390.5);

	this.shape_376 = new cjs.Shape();
	this.shape_376.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_376.setTransform(1617.7071,393.2167);

	this.shape_377 = new cjs.Shape();
	this.shape_377.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_377.setTransform(1604.06,393.2);

	this.shape_378 = new cjs.Shape();
	this.shape_378.graphics.f("#000000").s().p("AhFBUIAAinIBTAAQAUAAAMANQAMALAAAVQAAAKgCAHQgDAHgGAHQALAFAGALQAGAKAAAQQAAAPgGAKQgGALgLAHQgLAGgPAAgAgpA8IA5AAQANABAHgIQAHgHABgOQgBgMgHgHQgHgIgNAAIg5AAgAgpgOIAzAAQAKAAAGgHQAGgFAAgLQAAgLgGgFQgGgHgKABIgzAAg");
	this.shape_378.setTransform(1588.375,390.8);

	this.shape_379 = new cjs.Shape();
	this.shape_379.graphics.f("#000000").s().p("AgKALQgEgEAAgHQAAgGAEgEQAEgEAGAAQAHAAAEAEQAEAEAAAGQAAAHgEAEQgEAEgHAAQgGAAgEgEg");
	this.shape_379.setTransform(1564.275,398.075);

	this.shape_380 = new cjs.Shape();
	this.shape_380.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_380.setTransform(1553.475,393.075);

	this.shape_381 = new cjs.Shape();
	this.shape_381.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_381.setTransform(1538.075,393.2);

	this.shape_382 = new cjs.Shape();
	this.shape_382.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_382.setTransform(1527.275,390.5);

	this.shape_383 = new cjs.Shape();
	this.shape_383.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHALAAIAKgBQAFgBADgCIAKAUQgGAEgIACQgHACgJABQgOgBgJgFg");
	this.shape_383.setTransform(1519.7,391.45);

	this.shape_384 = new cjs.Shape();
	this.shape_384.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_384.setTransform(1506.775,393.175);

	this.shape_385 = new cjs.Shape();
	this.shape_385.graphics.f("#000000").s().p("ABQA9IAAhBQAAgNgEgHQgEgIgHgDQgHgDgIAAQgTAAgIAKQgJALAAARIAAA9IgbAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgSAAgJAJQgJAJAAASIAAA/IgdAAIAAh3IAdAAIAAAVQACgGAFgFQAGgFAJgEQAIgDANAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAJgFQAKgEAOAAQAMAAAMAEQALAFAIAMQAHAMAAAUIAABEg");
	this.shape_385.setTransform(1487.25,393.075);

	this.shape_386 = new cjs.Shape();
	this.shape_386.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_386.setTransform(1471.825,390.5);

	this.shape_387 = new cjs.Shape();
	this.shape_387.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_387.setTransform(1461.125,393.075);

	this.shape_388 = new cjs.Shape();
	this.shape_388.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_388.setTransform(1445.825,393.175);

	this.shape_389 = new cjs.Shape();
	this.shape_389.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_389.setTransform(1418.625,390.8);

	this.shape_390 = new cjs.Shape();
	this.shape_390.graphics.f("#000000").s().p("AgYBVQgKgCgHgEQgHgDgDgEIAMgSQAGAEAIAEQAIADAMAAIANgCQAIgBAGgEQAHgFAEgIQAEgHABgMIAAgKQgDAFgGAFQgGAFgJADQgJADgKAAQgTABgNgIQgNgIgIgOQgGgNgBgTQAAgTAIgOQAHgOANgIQAOgHASgBQALAAAJAEQAJAEAGAFQAFAFADAFIAAgUIAcAAIAABrQgBASgFAMQgGAMgKAIQgJAHgNAEQgMADgMABQgMgBgKgCgAAAhAQgRAAgKAKQgKAKgBAUQABATAKAKQAKALASAAQAPAAAKgJQAKgHACgRIAAgNQgCgSgKgIQgJgJgPAAIgCABg");
	this.shape_390.setTransform(1402.75,395.7);

	this.shape_391 = new cjs.Shape();
	this.shape_391.graphics.f("#000000").s().p("AghA5QgMgFgHgMQgIgMAAgUIAAhEIAcAAIAABBQAAANAEAIQAEAHAHADQAHADAHAAQARAAAJgJQAJgJABgSIAAg/IAcAAIAAB3IgcAAIAAgVQgDAGgGAFQgFAFgJAEQgJADgLAAQgMAAgLgEg");
	this.shape_391.setTransform(1387.375,393.325);

	this.shape_392 = new cjs.Shape();
	this.shape_392.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_392.setTransform(1371.975,393.2);

	this.shape_393 = new cjs.Shape();
	this.shape_393.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_393.setTransform(1360.275,393.175);

	this.shape_394 = new cjs.Shape();
	this.shape_394.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_394.setTransform(1347.575,390.8);

	this.shape_395 = new cjs.Shape();
	this.shape_395.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgFgKgBgRIAAgxIgNAAIAAgYIANAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAFAHALAAIAJgBQAEgBAEgCIAKAUQgHAEgHACQgHACgJABQgNgBgKgFg");
	this.shape_395.setTransform(1334.8,391.45);

	this.shape_396 = new cjs.Shape();
	this.shape_396.graphics.f("#000000").s().p("AgYBVQgJgCgIgEQgHgDgEgEIAOgSQAEAEAJAEQAIADAMAAIANgCQAIgBAHgEQAGgFAEgIQAEgHAAgMIAAgKQgDAFgFAFQgGAFgJADQgJADgLAAQgSABgNgIQgOgIgGgOQgIgNABgTQgBgTAIgOQAIgOANgIQANgHARgBQAMAAAJAEQAJAEAFAFQAGAFACAFIAAgUIAcAAIAABrQABASgGAMQgGAMgKAIQgKAHgLAEQgNADgMABQgNgBgJgCgAAAhAQgRAAgKAKQgKAKAAAUQAAATAKAKQAKALARAAQAQAAAKgJQAKgHABgRIAAgNQgBgSgKgIQgJgJgPAAIgCABg");
	this.shape_396.setTransform(1308.65,395.7);

	this.shape_397 = new cjs.Shape();
	this.shape_397.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_397.setTransform(1293.275,393.075);

	this.shape_398 = new cjs.Shape();
	this.shape_398.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_398.setTransform(1282.525,390.5);

	this.shape_399 = new cjs.Shape();
	this.shape_399.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_399.setTransform(1276.5,390.8);

	this.shape_400 = new cjs.Shape();
	this.shape_400.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_400.setTransform(1270.5,390.8);

	this.shape_401 = new cjs.Shape();
	this.shape_401.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_401.setTransform(1260.01,393.2);

	this.shape_402 = new cjs.Shape();
	this.shape_402.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgNAAIAAgYIANAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAFAHALAAIAJgBQAEgBAFgCIAJAUQgHAEgHACQgHACgJABQgOgBgJgFg");
	this.shape_402.setTransform(1248.15,391.45);

	this.shape_403 = new cjs.Shape();
	this.shape_403.graphics.f("#000000").s().p("AgvBWIgLgDIAHgXIAFACIAGAAQAFAAAGgDQAEgEAEgGIACgFIADgHIACgFIg3h3IAfAAIAmBXIAohXIAeAAIhECTQgGAOgJAHQgLAHgNAAIgKgCg");
	this.shape_403.setTransform(1235.05,395.975);

	this.shape_404 = new cjs.Shape();
	this.shape_404.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_404.setTransform(1223.125,393.175);

	this.shape_405 = new cjs.Shape();
	this.shape_405.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_405.setTransform(1210.425,393.2);

	this.shape_406 = new cjs.Shape();
	this.shape_406.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHAMAAIAJgBQAFgBAEgCIAJAUQgHAEgHACQgHACgJABQgOgBgJgFg");
	this.shape_406.setTransform(1198.3,391.45);

	this.shape_407 = new cjs.Shape();
	this.shape_407.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_407.setTransform(1186.1071,393.2167);

	this.shape_408 = new cjs.Shape();
	this.shape_408.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_408.setTransform(1163.35,390.8);

	this.shape_409 = new cjs.Shape();
	this.shape_409.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_409.setTransform(1152.775,393.175);

	this.shape_410 = new cjs.Shape();
	this.shape_410.graphics.f("#000000").s().p("AghA5QgMgFgHgMQgIgMAAgUIAAhEIAcAAIAABBQAAANAEAIQAEAHAHADQAHADAHAAQARAAAJgJQAJgJABgSIAAg/IAcAAIAAB3IgcAAIAAgVQgDAGgGAFQgFAFgJAEQgJADgLAAQgMAAgLgEg");
	this.shape_410.setTransform(1137.975,393.325);

	this.shape_411 = new cjs.Shape();
	this.shape_411.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_411.setTransform(1123.1571,393.2167);

	this.shape_412 = new cjs.Shape();
	this.shape_412.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_412.setTransform(1113.725,390.5);

	this.shape_413 = new cjs.Shape();
	this.shape_413.graphics.f("#000000").s().p("AgOA8Ig2h3IAeAAIAmBWIAohWIAeAAIg3B3g");
	this.shape_413.setTransform(1103.2,393.2);

	this.shape_414 = new cjs.Shape();
	this.shape_414.graphics.f("#000000").s().p("AglBNQgNgHgHgOQgIgOAAgTQABgTAGgNQAIgOAMgIQAOgIASAAQALAAAJADQAJADAGAFQAFAFADAGIAAhDIAdAAIAACnIgdAAIAAgUQgCAFgGAFQgGAFgIAEQgJADgLAAQgSAAgOgIgAgbgGQgLAJAAAUQABATAJALQALAKARAAQAQAAALgIQAJgJABgRIAAgNQgBgQgJgIQgKgJgRAAQgRAAgKALg");
	this.shape_414.setTransform(1075.15,390.925);

	this.shape_415 = new cjs.Shape();
	this.shape_415.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_415.setTransform(1060.075,393.075);

	this.shape_416 = new cjs.Shape();
	this.shape_416.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_416.setTransform(1044.775,393.175);

	this.shape_417 = new cjs.Shape();
	this.shape_417.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_417.setTransform(1018.1571,393.2167);

	this.shape_418 = new cjs.Shape();
	this.shape_418.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_418.setTransform(1007.075,393.175);

	this.shape_419 = new cjs.Shape();
	this.shape_419.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_419.setTransform(994.56,393.2);

	this.shape_420 = new cjs.Shape();
	this.shape_420.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAFAHAKAAIAKgBQAEgBAEgCIAJAUQgFAEgIACQgHACgJABQgNgBgKgFg");
	this.shape_420.setTransform(982.7,391.45);

	this.shape_421 = new cjs.Shape();
	this.shape_421.graphics.f("#000000").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIAMIgVAPQgFgIgJgEQgIgEgLgBQgSABgKAKQgKAKgBARQABASAKAKQAKAKASABQALAAAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_421.setTransform(970.775,393.2);

	this.shape_422 = new cjs.Shape();
	this.shape_422.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_422.setTransform(956.375,393.175);

	this.shape_423 = new cjs.Shape();
	this.shape_423.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_423.setTransform(945.325,393.175);

	this.shape_424 = new cjs.Shape();
	this.shape_424.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_424.setTransform(932.725,393.175);

	this.shape_425 = new cjs.Shape();
	this.shape_425.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBASIAAA/IgcAAIAAinIAcAAIAABFQADgGAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_425.setTransform(917.925,390.8);

	this.shape_426 = new cjs.Shape();
	this.shape_426.graphics.f("#000000").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIAMIgVAPQgFgIgJgEQgIgEgLgBQgSABgKAKQgKAKgBARQABASAKAKQAKAKASABQALAAAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_426.setTransform(903.875,393.2);

	this.shape_427 = new cjs.Shape();
	this.shape_427.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_427.setTransform(877.16,393.2);

	this.shape_428 = new cjs.Shape();
	this.shape_428.graphics.f("#000000").s().p("AgOA8Ig3h3IAfAAIAmBWIAohWIAeAAIg3B3g");
	this.shape_428.setTransform(863.6,393.2);

	this.shape_429 = new cjs.Shape();
	this.shape_429.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_429.setTransform(853.075,390.5);

	this.shape_430 = new cjs.Shape();
	this.shape_430.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_430.setTransform(843.4571,393.2167);

	this.shape_431 = new cjs.Shape();
	this.shape_431.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_431.setTransform(830.2071,393.2167);

	this.shape_432 = new cjs.Shape();
	this.shape_432.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_432.setTransform(816.56,393.2);

	this.shape_433 = new cjs.Shape();
	this.shape_433.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_433.setTransform(805.125,393.175);

	this.shape_434 = new cjs.Shape();
	this.shape_434.graphics.f("#000000").s().p("AhABVIAAinIAcAAIAAAUQACgFAGgFQAFgFAJgEQAIgDANAAQARAAANAIQANAHAIAOQAHAOAAATQAAATgHANQgGAOgOAIQgNAIgSAAQgMAAgIgDQgJgDgGgFQgFgFgDgGIAABDgAgZg2QgKAIgBASIAAANQABARAKAIQAKAIAPAAQASAAAKgLQAKgJAAgUQAAgTgKgLQgKgKgSAAIgBAAQgPAAgJAIg");
	this.shape_434.setTransform(792.4,395.475);

	this.shape_435 = new cjs.Shape();
	this.shape_435.graphics.f("#000000").s().p("AAhA8IghgnIgfAnIgjAAIAyg8Igyg7IAjAAIAfAnIAhgnIAjAAIgzA7IAzA8g");
	this.shape_435.setTransform(776.95,393.2);

	this.shape_436 = new cjs.Shape();
	this.shape_436.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_436.setTransform(763.61,393.2);

	this.shape_437 = new cjs.Shape();
	this.shape_437.graphics.f("#000000").s().p("AgYBVQgKgCgGgEQgHgDgFgEIAOgSQAEAEAJAEQAIADANAAIAMgCQAIgBAHgEQAGgFAEgIQAEgHAAgMIAAgKQgDAFgFAFQgGAFgJADQgJADgKAAQgTABgNgIQgOgIgGgOQgIgNABgTQAAgTAHgOQAIgOAMgIQANgHATgBQALAAAJAEQAJAEAGAFQAFAFACAFIAAgUIAdAAIAABrQAAASgGAMQgGAMgKAIQgKAHgLAEQgNADgMABQgMgBgKgCgAAAhAQgRAAgKAKQgKAKAAAUQAAATAKAKQAKALARAAQAQAAAKgJQAKgHABgRIAAgNQgBgSgKgIQgJgJgPAAIgCABg");
	this.shape_437.setTransform(735.55,395.7);

	this.shape_438 = new cjs.Shape();
	this.shape_438.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_438.setTransform(720.175,393.075);

	this.shape_439 = new cjs.Shape();
	this.shape_439.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_439.setTransform(709.425,390.5);

	this.shape_440 = new cjs.Shape();
	this.shape_440.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgNAAIAAgYIANAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHAMAAIAJgBQAEgBAFgCIAJAUQgHAEgHACQgHACgJABQgNgBgKgFg");
	this.shape_440.setTransform(701.85,391.45);

	this.shape_441 = new cjs.Shape();
	this.shape_441.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_441.setTransform(688.925,393.175);

	this.shape_442 = new cjs.Shape();
	this.shape_442.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_442.setTransform(674.31,393.2);

	this.shape_443 = new cjs.Shape();
	this.shape_443.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_443.setTransform(662.875,393.175);

	this.shape_444 = new cjs.Shape();
	this.shape_444.graphics.f("#000000").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIAMIgVAPQgFgIgJgEQgIgEgLgBQgSABgKAKQgKAKgBARQABASAKAKQAKAKASABQALAAAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_444.setTransform(651.025,393.2);

	this.shape_445 = new cjs.Shape();
	this.shape_445.graphics.f("#000000").s().p("AgvBWIgMgDIAIgXIAGACIAEAAQAHAAAFgDQAEgEADgGIADgFIADgHIACgFIg3h3IAfAAIAmBXIAohXIAeAAIhECTQgGAOgKAHQgJAHgNAAIgLgCg");
	this.shape_445.setTransform(1811.2,361.775);

	this.shape_446 = new cjs.Shape();
	this.shape_446.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_446.setTransform(1797.225,359);

	this.shape_447 = new cjs.Shape();
	this.shape_447.graphics.f("#000000").s().p("AgYByIgEAAIAAgWQAIAAAGgBQAGgCADgFQAEgEAAgJIAAgWIAAgcIAAgeIAAgdIAAgVIAbAAIAAB/QAAAMgEALQgGAKgLAHQgJAGgSAAIgCAAgAAAhUQgEgEAAgIQAAgIAEgEQAFgFAHAAQAIAAAEAFQAFAEAAAIQAAAIgFAEQgEAFgIAAQgHAAgFgFg");
	this.shape_447.setTransform(1785.25,359.025);

	this.shape_448 = new cjs.Shape();
	this.shape_448.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_448.setTransform(1775.775,358.875);

	this.shape_449 = new cjs.Shape();
	this.shape_449.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_449.setTransform(1760.56,359);

	this.shape_450 = new cjs.Shape();
	this.shape_450.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_450.setTransform(1741.125,356.6);

	this.shape_451 = new cjs.Shape();
	this.shape_451.graphics.f("#000000").s().p("AgKALQgEgEAAgHQAAgGAEgEQAEgEAGAAQAHAAAEAEQAEAEAAAGQAAAHgEAEQgEAEgHAAQgGAAgEgEg");
	this.shape_451.setTransform(1726.075,363.875);

	this.shape_452 = new cjs.Shape();
	this.shape_452.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_452.setTransform(1715.275,358.875);

	this.shape_453 = new cjs.Shape();
	this.shape_453.graphics.f("#000000").s().p("AgYBVQgJgCgIgEQgGgDgEgEIAMgSQAGAFAIACQAIAEAMAAIAOgCQAHgBAGgEQAHgFAEgIQAEgHABgNIAAgJQgDAFgGAFQgGAFgJADQgJADgLAAQgSABgNgIQgNgIgIgOQgGgNgBgTQAAgTAIgOQAHgOAOgIQANgHARgBQAMAAAJAEQAJAEAFAFQAGAFADAFIAAgUIAbAAIAABrQAAASgFAMQgGAMgJAIQgLAHgMAEQgMADgMABQgMgBgKgCgAAAhAQgRAAgKAKQgKAKgBAUQABATAKAKQAKALASAAQAPAAAKgIQAKgIACgRIAAgNQgCgSgKgIQgJgJgPAAIgCABg");
	this.shape_453.setTransform(1699.4,361.5);

	this.shape_454 = new cjs.Shape();
	this.shape_454.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_454.setTransform(1688.675,356.3);

	this.shape_455 = new cjs.Shape();
	this.shape_455.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_455.setTransform(1679.0571,359.0167);

	this.shape_456 = new cjs.Shape();
	this.shape_456.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_456.setTransform(1665.41,359);

	this.shape_457 = new cjs.Shape();
	this.shape_457.graphics.f("#000000").s().p("AglBNQgNgHgHgOQgIgOAAgTQAAgTAHgNQAIgOANgIQANgIASAAQALAAAJADQAJADAFAFQAGAFADAGIAAhDIAcAAIAACnIgcAAIAAgUQgDAFgFAFQgFAFgJAEQgJADgMAAQgRAAgOgIgAgbgGQgLAJABAUQAAATAKALQAKAKARAAQAQAAALgIQAJgJABgRIAAgNQgBgQgJgIQgKgJgRAAQgRAAgKALg");
	this.shape_457.setTransform(1650,356.725);

	this.shape_458 = new cjs.Shape();
	this.shape_458.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_458.setTransform(1629.225,358.975);

	this.shape_459 = new cjs.Shape();
	this.shape_459.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_459.setTransform(1616.71,359);

	this.shape_460 = new cjs.Shape();
	this.shape_460.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHALAAIAKgBQAFgBADgCIAJAUQgFAEgIACQgHACgJABQgOgBgJgFg");
	this.shape_460.setTransform(1604.85,357.25);

	this.shape_461 = new cjs.Shape();
	this.shape_461.graphics.f("#000000").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIAMIgVAPQgFgIgJgEQgIgEgLgBQgSABgKAKQgKAKgBARQABASAKAKQAKAKASABQALAAAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_461.setTransform(1592.925,359);

	this.shape_462 = new cjs.Shape();
	this.shape_462.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_462.setTransform(1578.525,358.975);

	this.shape_463 = new cjs.Shape();
	this.shape_463.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_463.setTransform(1567.475,358.975);

	this.shape_464 = new cjs.Shape();
	this.shape_464.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_464.setTransform(1554.875,358.975);

	this.shape_465 = new cjs.Shape();
	this.shape_465.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBARIAABAIgcAAIAAinIAcAAIAABEQADgFAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_465.setTransform(1540.075,356.6);

	this.shape_466 = new cjs.Shape();
	this.shape_466.graphics.f("#000000").s().p("AgcA3QgPgIgIgOQgIgOAAgTQAAgSAIgOQAIgOAPgIQAPgIATAAQASAAAOAHQAOAHAIAMIgVAPQgFgIgJgEQgIgEgLgBQgSABgKAKQgKAKgBARQABASAKAKQAKAKASABQALAAAIgFQAJgEAFgHIAVANQgIANgOAHQgOAHgSAAQgTAAgPgIg");
	this.shape_466.setTransform(1526.025,359);

	this.shape_467 = new cjs.Shape();
	this.shape_467.graphics.f("#000000").s().p("AglBNQgNgHgHgOQgIgOAAgTQAAgTAIgNQAGgOANgIQAOgIASAAQALAAAJADQAJADAGAFQAFAFADAGIAAhDIAdAAIAACnIgdAAIAAgUQgCAFgGAFQgGAFgIAEQgJADgLAAQgTAAgNgIgAgbgGQgLAJAAAUQABATAJALQALAKARAAQARAAAJgIQAKgJABgRIAAgNQgBgQgKgIQgJgJgRAAQgRAAgKALg");
	this.shape_467.setTransform(1502.1,356.725);

	this.shape_468 = new cjs.Shape();
	this.shape_468.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_468.setTransform(1487.025,358.875);

	this.shape_469 = new cjs.Shape();
	this.shape_469.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_469.setTransform(1471.725,358.975);

	this.shape_470 = new cjs.Shape();
	this.shape_470.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_470.setTransform(1447.975,358.875);

	this.shape_471 = new cjs.Shape();
	this.shape_471.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_471.setTransform(1432.575,359);

	this.shape_472 = new cjs.Shape();
	this.shape_472.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_472.setTransform(1421.775,356.3);

	this.shape_473 = new cjs.Shape();
	this.shape_473.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgFgKgBgRIAAgxIgNAAIAAgYIANAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAEAHAMAAIAJgBQAEgBAFgCIAJAUQgHAEgHACQgHACgJABQgOgBgJgFg");
	this.shape_473.setTransform(1414.2,357.25);

	this.shape_474 = new cjs.Shape();
	this.shape_474.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_474.setTransform(1401.275,358.975);

	this.shape_475 = new cjs.Shape();
	this.shape_475.graphics.f("#000000").s().p("ABQA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgUAAgIAKQgJALABARIAAA9IgcAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgRAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAJgDAMAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAJgFQALgEANAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_475.setTransform(1381.75,358.875);

	this.shape_476 = new cjs.Shape();
	this.shape_476.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_476.setTransform(1366.325,356.3);

	this.shape_477 = new cjs.Shape();
	this.shape_477.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_477.setTransform(1355.625,358.875);

	this.shape_478 = new cjs.Shape();
	this.shape_478.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_478.setTransform(1340.325,358.975);

	this.shape_479 = new cjs.Shape();
	this.shape_479.graphics.f("#000000").s().p("AhJBUIAAinIBBAAQAYAAATALQASAKALATQAKATAAAZQAAAZgKATQgLASgSALQgTAKgYAAgAgtA7IAiAAQARAAANgHQANgIAHgNQAHgNABgSQgBgSgHgNQgHgNgNgHQgNgHgRgBIgiAAg");
	this.shape_479.setTransform(1315.675,356.6);

	this.shape_480 = new cjs.Shape();
	this.shape_480.graphics.f("#000000").s().p("Ag6BVIAAgYIBDhAQAKgJAEgIQAFgIAAgGQAAgLgHgHQgHgGgNgBQgLABgKAFQgKAGgIAKIgVgPQALgQAPgIQAQgIARAAQAPAAANAFQANAGAHALQAHALABAQQAAALgGALQgFALgOAMIg1AzIBSAAIAAAYg");
	this.shape_480.setTransform(1299.475,356.475);

	this.shape_481 = new cjs.Shape();
	this.shape_481.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_481.setTransform(1275.675,358.875);

	this.shape_482 = new cjs.Shape();
	this.shape_482.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_482.setTransform(1264.925,356.3);

	this.shape_483 = new cjs.Shape();
	this.shape_483.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHAMAAIAJgBQAFgBADgCIAJAUQgGAEgHACQgHACgJABQgOgBgJgFg");
	this.shape_483.setTransform(1247.9,357.25);

	this.shape_484 = new cjs.Shape();
	this.shape_484.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_484.setTransform(1235.7071,359.0167);

	this.shape_485 = new cjs.Shape();
	this.shape_485.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_485.setTransform(1222.06,359);

	this.shape_486 = new cjs.Shape();
	this.shape_486.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_486.setTransform(1210.625,358.975);

	this.shape_487 = new cjs.Shape();
	this.shape_487.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_487.setTransform(1198.11,359);

	this.shape_488 = new cjs.Shape();
	this.shape_488.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHAMAAIAJgBQAFgBADgCIAJAUQgGAEgHACQgHACgJABQgOgBgJgFg");
	this.shape_488.setTransform(1186.25,357.25);

	this.shape_489 = new cjs.Shape();
	this.shape_489.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_489.setTransform(1173.225,358.875);

	this.shape_490 = new cjs.Shape();
	this.shape_490.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_490.setTransform(1162.475,356.3);

	this.shape_491 = new cjs.Shape();
	this.shape_491.graphics.f("#000000").s().p("AgYBVQgKgCgGgEQgHgDgFgEIAOgSQAEAFAJACQAIAEANAAIAMgCQAIgBAHgEQAGgFAEgIQAEgHAAgNIAAgJQgDAFgFAFQgGAFgJADQgIADgMAAQgSABgNgIQgOgIgGgOQgIgNAAgTQABgTAHgOQAIgOAMgIQANgHASgBQAMAAAJAEQAJAEAGAFQAFAFACAFIAAgUIAdAAIAABrQAAASgGAMQgGAMgKAIQgKAHgLAEQgNADgMABQgNgBgJgCgAAAhAQgRAAgKAKQgKAKAAAUQAAATAKAKQAKALARAAQAQAAAKgIQAKgIABgRIAAgNQgBgSgKgIQgJgJgPAAIgCABg");
	this.shape_491.setTransform(1142.35,361.5);

	this.shape_492 = new cjs.Shape();
	this.shape_492.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_492.setTransform(1126.975,358.875);

	this.shape_493 = new cjs.Shape();
	this.shape_493.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_493.setTransform(1111.575,359);

	this.shape_494 = new cjs.Shape();
	this.shape_494.graphics.f("#000000").s().p("AghA8IAAh3IAcAAIAAAVQADgFAEgFQAFgFAIgDQAIgDALAAIAAAXQgRAAgLAHQgKAIgBATIAAA+g");
	this.shape_494.setTransform(1099.875,358.975);

	this.shape_495 = new cjs.Shape();
	this.shape_495.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgOAAIAAgYIAOAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHALAAIAKgBQAFgBADgCIAJAUQgFAEgIACQgHACgJABQgOgBgJgFg");
	this.shape_495.setTransform(1090.05,357.25);

	this.shape_496 = new cjs.Shape();
	this.shape_496.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_496.setTransform(1077.8571,359.0167);

	this.shape_497 = new cjs.Shape();
	this.shape_497.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_497.setTransform(1053.975,358.975);

	this.shape_498 = new cjs.Shape();
	this.shape_498.graphics.f("#000000").s().p("AAhBUIAAhCQAAgNgEgHQgFgIgGgDQgHgCgIAAQgRAAgIAJQgJAJgBARIAABAIgcAAIAAinIAcAAIAABEQADgFAFgFQAGgFAIgEQAJgEAMAAQAMAAALAFQAMAFAHAMQAIALAAAUIAABFg");
	this.shape_498.setTransform(1030.225,356.6);

	this.shape_499 = new cjs.Shape();
	this.shape_499.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgFgKgBgRIAAgxIgNAAIAAgYIANAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAFAHAKAAIAKgBQAEgBAEgCIAJAUQgFAEgIACQgHACgJABQgNgBgKgFg");
	this.shape_499.setTransform(1017.45,357.25);

	this.shape_500 = new cjs.Shape();
	this.shape_500.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_500.setTransform(1008.825,356.3);

	this.shape_501 = new cjs.Shape();
	this.shape_501.graphics.f("#000000").s().p("AAiA8IgihWIghBWIgeAAIgvh3IAeAAIAiBVIAihVIAaAAIAhBVIAihVIAeAAIgvB3g");
	this.shape_501.setTransform(994.1,359);

	this.shape_502 = new cjs.Shape();
	this.shape_502.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgFgKgBgRIAAgxIgNAAIAAgYIANAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAFAHAKAAIAKgBQAEgBAEgCIAJAUQgFAEgIACQgHACgJABQgNgBgKgFg");
	this.shape_502.setTransform(968.4,357.25);

	this.shape_503 = new cjs.Shape();
	this.shape_503.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_503.setTransform(955.375,358.875);

	this.shape_504 = new cjs.Shape();
	this.shape_504.graphics.f("#000000").s().p("AgfA3QgPgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIASAAQAQAAAMAGQAMAFAIALQAIAJADAMQAEAMgBAMIhiAAQACASALAIQAKAJAQAAQAMAAAJgFQAJgEAEgHIASAPQgJALgOAHQgNAGgSAAQgTAAgOgIgAAlgMQgDgLgJgHQgJgHgOgBQgNABgKAGQgJAHgEAMIBHAAIAAAAg");
	this.shape_504.setTransform(940.16,359);

	this.shape_505 = new cjs.Shape();
	this.shape_505.graphics.f("#000000").s().p("AglBNQgNgHgHgOQgIgOAAgTQAAgTAHgNQAHgOANgIQAOgIASAAQALAAAJADQAJADAGAFQAFAFADAGIAAhDIAdAAIAACnIgdAAIAAgUQgCAFgGAFQgGAFgIAEQgJADgLAAQgTAAgNgIgAgbgGQgLAJAAAUQABATAJALQALAKARAAQARAAAJgIQAKgJABgRIAAgNQgBgQgKgIQgJgJgRAAQgRAAgKALg");
	this.shape_505.setTransform(924.75,356.725);

	this.shape_506 = new cjs.Shape();
	this.shape_506.graphics.f("#000000").s().p("AghA5QgMgFgHgMQgIgMAAgUIAAhEIAcAAIAABBQAAANAEAIQAEAHAHADQAHADAHAAQARAAAJgJQAJgJABgSIAAg/IAcAAIAAB3IgcAAIAAgVQgDAGgGAFQgFAFgJAEQgJADgLAAQgMAAgLgEg");
	this.shape_506.setTransform(909.675,359.125);

	this.shape_507 = new cjs.Shape();
	this.shape_507.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgGgKAAgRIAAgxIgNAAIAAgYIANAAIAAgmIAdAAIAAAmIAiAAIAAAYIgiAAIAAAwQgBAMAEAHQAEAHAMAAIAJgBQAEgBAFgCIAJAUQgHAEgHACQgHACgJABQgNgBgKgFg");
	this.shape_507.setTransform(897.6,357.25);

	this.shape_508 = new cjs.Shape();
	this.shape_508.graphics.f("#000000").s().p("AgaA7QgPgEgOgIIAKgVQALAGAMAEQAMAEAMAAQAJAAAHgDQAGgDABgFQABgGgGgEIgQgFIgRgEQgLgDgKgGQgJgEgGgIQgGgJACgMQABgLAHgHQAGgGAKgDQAKgDANAAQAKgBAKABQAKABAJADQAJADAKAGIgIAWQgKgGgLgEQgMgEgLAAQgKAAgGADQgGADgBAGQgBAFAGAEIAPAFIAQAEQAMADAKAFQAKAFAGAIQAGAJgBAMQgCAMgHAHQgIAHgLADQgLADgNAAQgQAAgOgEg");
	this.shape_508.setTransform(885.4071,359.0167);

	this.shape_509 = new cjs.Shape();
	this.shape_509.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_509.setTransform(861.425,358.875);

	this.shape_510 = new cjs.Shape();
	this.shape_510.graphics.f("#000000").s().p("AgiA3QgOgIgIgOQgJgOAAgTQAAgSAJgOQAIgOAOgIQAPgIATAAQAUAAAOAIQAPAIAIAOQAIAOABASQgBATgIAOQgIAOgPAIQgOAIgUAAQgTAAgPgIgAgcgbQgKAKgBARQABASAKAKQALAKARABQASgBALgKQAKgKAAgSQAAgRgKgKQgLgKgSgBQgRABgLAKg");
	this.shape_510.setTransform(846.025,359);

	this.shape_511 = new cjs.Shape();
	this.shape_511.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_511.setTransform(835.225,356.3);

	this.shape_512 = new cjs.Shape();
	this.shape_512.graphics.f("#000000").s().p("AgIBLQgKgGgGgLQgFgKgBgRIAAgxIgNAAIAAgYIANAAIAAgmIAcAAIAAAmIAjAAIAAAYIgjAAIAAAwQAAAMAEAHQAFAHALAAIAJgBQAEgBAFgCIAJAUQgHAEgHACQgHACgJABQgNgBgKgFg");
	this.shape_512.setTransform(827.65,357.25);

	this.shape_513 = new cjs.Shape();
	this.shape_513.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_513.setTransform(814.725,358.975);

	this.shape_514 = new cjs.Shape();
	this.shape_514.graphics.f("#000000").s().p("ABQA9IAAhBQAAgNgEgHQgEgIgHgDQgHgDgHAAQgUAAgIAKQgJALABARIAAA9IgcAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgRAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAJgDAMAAQAJAAAJACQAJADAIAHQAGAGAEALQADgHAGgHQAGgGAKgFQAKgEANAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_514.setTransform(795.2,358.875);

	this.shape_515 = new cjs.Shape();
	this.shape_515.graphics.f("#000000").s().p("AgNBXIAAh3IAbAAIAAB3gAgLg5QgFgEAAgIQAAgHAFgFQAEgFAHAAQAIAAAEAFQAFAFAAAHQAAAIgFAEQgEAFgIABQgHgBgEgFg");
	this.shape_515.setTransform(779.775,356.3);

	this.shape_516 = new cjs.Shape();
	this.shape_516.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_516.setTransform(769.075,358.875);

	this.shape_517 = new cjs.Shape();
	this.shape_517.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_517.setTransform(753.775,358.975);

	this.shape_518 = new cjs.Shape();
	this.shape_518.graphics.f("#000000").s().p("AAhA9IAAhBQAAgNgEgHQgFgIgGgDQgHgDgIAAQgQAAgJAJQgJAJgBASIAAA/IgcAAIAAh3IAcAAIAAAVQADgGAFgFQAGgFAJgEQAIgDAMAAQAMAAALAEQAMAFAHAMQAIAMAAAUIAABEg");
	this.shape_518.setTransform(730.025,358.875);

	this.shape_519 = new cjs.Shape();
	this.shape_519.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_519.setTransform(714.725,358.975);

	this.shape_520 = new cjs.Shape();
	this.shape_520.graphics.f("#000000").s().p("ABQA9IAAhBQAAgNgEgHQgEgIgHgDQgHgDgIAAQgTAAgIAKQgJALAAARIAAA9IgbAAIAAhBQAAgNgEgHQgFgIgGgDQgHgDgHAAQgSAAgJAJQgJAJAAASIAAA/IgdAAIAAh3IAdAAIAAAVQACgGAGgFQAFgFAJgEQAIgDANAAQAJAAAJACQAJADAHAHQAHAGAEALQADgHAGgHQAGgGAJgFQAKgEAOAAQAMAAAMAEQALAFAIAMQAHAMAAAUIAABEg");
	this.shape_520.setTransform(686.25,358.875);

	this.shape_521 = new cjs.Shape();
	this.shape_521.graphics.f("#000000").s().p("AgiA7QgLgEgHgIQgGgIgBgOQAAgOAHgIQAHgHALgEQALgEALABIArAAQAAgNgJgHQgIgHgOgBQgMAAgLADQgLAEgJAHIgMgTQAHgFAIgEQAJgEAKgCQALgDAKAAQAJAAALADQAKACAJAGQAJAGAGAKQAGAKAAAPIAABGIgcAAIAAgQQgIAJgLAFQgLAFgOAAQgMAAgKgEgAgZAKQgHAFAAAIQAAAHAEAEQAEAFAGABQAGACAHAAQAHAAAHgCQAIgCAGgFQAGgFADgIIAAgPIglAAQgOAAgGAFg");
	this.shape_521.setTransform(666.275,358.975);

	this.shape_522 = new cjs.Shape();
	this.shape_522.graphics.f("#000000").s().p("AgNBUIAAinIAbAAIAACng");
	this.shape_522.setTransform(647.225,356.6);

	this.shape_523 = new cjs.Shape();
	this.shape_523.graphics.f("#FF6666").s().p("AhVGtIgQAAIAAgDQgRAAgSADIgRABQgKAAgMgDIgPgCIgFABIgHABQgEAAgBgFIAAg9IgDiPIgEicIgDhmIAAhZIABh9IAChxQACgwADgHQAGgEA+gCQA/gCBQABICPACQA+ACAFADQACAGACARIABAjQAAASgCAFQgDAGgBAFIgCAHIABAGIAFAZIADAbQABANgCACQgFABgrABIhhACIhSACQgkABAAABIAAA2IgBCCIAPgBIBDgBIBAAAQAcAAABADIABALIgBAUIgBAUQgBAIgBABIgBAGQAAADABADQABACABAGIAAANQgBAGgDABQgCADAAAGQABAHACAHIAEAJQADADgDADQgCADgEACIgHADIgcAAIg6AAIg9AAIgPAAIgBDBIAUgBIBjgBIBaAAQAlABACABIABAMIgBAUIgBAUIgCAKIgBAGIABAGIACAIIAAAMQgBAGgDADQgCACAAAHQABAGACAHQACAGACADQADADgDADIgGAFIgHACIgxABIhlAAIhigBIgOAAIgFABIgFgBg");
	this.shape_523.setTransform(984.48,267.9583);

	this.shape_524 = new cjs.Shape();
	this.shape_524.graphics.f("#FF6666").s().p("ABkGtQgJgCgGgDQgHgDgBgBIAAg+IgBiSIgBi1IgvBIQgUAegDAAQgFAAgBACIgEAAIgEgCIgVgfIgshEIgBC0IAACRIgBA9IgIAEQgHADgJACQgJACgGgCQgHgDgNAAQgPABgNACIgRABQgJAAgNgDQgLgCgEABIgFAAIgHABQgEAAAAgEIgCg9IgCiQIgEicIgDhmIAAhZIAAh9IADhyQACgxACgGQABgBAMAAIAYAAIALgBIA1gDQABAAAAAAQAAAAABAAQAAAAAAAAQABAAAAAAIAwgBIADACIABADQAAAEADAEIACADIABADQAOAgANAqQANApAJAlIANAtQAFASACAAQAGAAANgfQANgfAOgpIAXhIIAMgnIAAgBIADgGQAEgEAAgEQAAgBAAAAQAAAAAAgBQABAAAAgBQAAAAABAAIACgCQA+ABApADIAMABIAYAAQALAAACABQACAGACAxIADByIAAB9IgBBZIgDBmIgDCcIgDCQIgBA9QgBAEgDAAIgIgBIgDAAQgGgBgKACQgMADgKAAIgSgBQgNgCgNgBQgOAAgHADIgIABIgIgBg");
	this.shape_524.setTransform(936.2667,267.6071);

	this.shape_525 = new cjs.Shape();
	this.shape_525.graphics.f("#FF6666").s().p("AAkGrQgGgDgOAAIgaADIgRABQgKAAgIgDQgHgCgEABIgFAAIgHABQgEAAAAgEIgBg/IgDiUIgEidIgChfQgDhXACiLIiUAAIAAgkIACgGIACgQIABgSQAAgJgCgEQgDgEAAgKIAAgXIACgVIABgJICZgBQABgBALAAIAYAAIAjAAIDpgBIABAGIAAANIAAAOIgBAIQAAAEABAKIACANQAAAGgBAFIgCASIgBAbIgBAZIAAAKIiUAAIAAAYIAAAlIABDQIACEDIACBwIAAAuIgGADIgNAEIgQADIgEAAIgJgBg");
	this.shape_525.setTransform(854.3063,267.8313);

	this.shape_526 = new cjs.Shape();
	this.shape_526.graphics.f("#FF6666").s().p("AiVGqIgsgxIgBjhIAAkpQAAiVAChRIAAgSIATgeIAEAAIBDgBIA3AAIANAdIAACCIAAACIAAAnIAAHrQAAAOAKgBQALgBAPgFQASgHARAAQADAAAAgGIAAgPIgCgPIAAgKIAAgCIAAAAIgCnLIAAgIIAAieIARgTIBCAAQAgABAIACQATAEAEAMQAEALAAAJIAJCCIAAAyIgBGlIABAAIgBA6IgDBKQgCAjgDAHIgLAQQgHAIgIAHQgHAGgFAAg");
	this.shape_526.setTransform(809.8625,267.675);

	this.shape_527 = new cjs.Shape();
	this.shape_527.graphics.f("#FF6666").s().p("AiZGqIgsgxIgBjiIAAkoQAAiVAChQIAAgTIAkgeIADAAIAQgBIBvgBQA8gBAwABQAxAAALACQAKADAJAGQAKAFAIAHIAMAMIAEAEIAICCIAAAyIAAGlIAAAAIAAA6IgDBLQgCAigEAIIgLAPQgHAIgHAHQgIAGgEAAgAgQkVQgWABAAANIAAISQAAAOANgBQANgBARgFQAUgHAQAAQADAAABgGIAAgPIgCgQIgBgKIAAgBIABAAIgBAAIgBnLIgCgVQgBgJgCgCQgcgFgUAAIgEAAg");
	this.shape_527.setTransform(768.6375,267.275);

	this.shape_528 = new cjs.Shape();
	this.shape_528.graphics.f("#FF6666").s().p("Ag0GqIh+AAIg3gBIAAgQIgCgoIgCgpIgBgZQAAgMgEgLQgCgJAAgFIAAgHQAAAAAAgBQAAAAABgBQAAAAAAAAQAAAAABAAIAEAAIAZAAIAegCQAOgBABgCQABgGABhKIABirIgBipQAAhLgDgFQgDgCgJABIgWAAIgZACQgLAAgFgCQgCgDgBgNIgBggIABghQAAgQACgFQACgJAAgRIgBggIAAgLQAAgDArgCQArgBA+ABIB7ACIBpACIArABIAKAJIAWAXQANANAKAPQALANACAKQACAMABAsIgBBjIgBBfIgBApIgGAFIgPAMQgJAIgJAFQgJAGgGACIAJAGQAIAEALALQAMAKAJAOQAIAOAAAPIABBEIABBTIABBKQgBAfgBAFQgDAGgOASQgNATgPARQgPARgGAEIgFADIgDAEQgCADgFADQgEADgNABIhHABIiCAAgAAVAfQAAAAgBABQAAAAgBAAQAAAAgBABQAAAAAAAAIgDADIgCADIAAACIAIDnIAkgPIADgDIAJgIIAHgKQAEgFABgEIABgjIAAhBIgBg4IAAgOQAAgDgLgGQgMgGgNgEIgTgIIgCAAIgDABgAAVkmQAAAAgBABQAAAAgBAAQAAABgBAAQAAAAAAABQgBAAAAAAQgBABAAAAQAAAAAAABQgBAAAAABIgCADIAAABIAIDfIAkABIADgEIAJgLIAHgMIAFgLIABgfIAAg5IgBgyIAAgNQAAgEgLgKQgMgLgNgJQgNgJgGgCIgDAAIgCAAg");
	this.shape_528.setTransform(722.025,268.0667);

	this.shape_529 = new cjs.Shape();
	this.shape_529.graphics.f("#FF6666").s().p("AB2GvQgDgEgLgsQgLgsgOhDIigAAQgOBBgLArQgLArgEAEQgGADgNgCIgbgGQgUgGgOgBQgOABgJAFIgJADQgDAAgBgDIgEgGIgDgGQgCgDgDAAQgBAAAAAAQAAgBgBAAQAAAAAAgBQgBAAAAgBIAAgIIABgJIABgIIABgDIANhSIAfi9IAei7IAOhYIAEgOQADgLAGgHQADgGAGghIANhLIANhIQAFggADgFQAEgEAcgCQAdgDAlAAQAkgBAcADQAdABAEAGQAEALAYB5IA4EUIA3ETIAYB5IAAADIgCAIIgEAKQgDAFgGAEQgFAEgIABIgQADIgJADIgFAEIgFAEQgFADgPADQgPACgQABQgPAAgGgFgAgQgkIgiChIBgAAIgiihIgOhFg");
	this.shape_529.setTransform(670.1125,267.5208);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_529},{t:this.shape_528},{t:this.shape_527},{t:this.shape_526},{t:this.shape_525},{t:this.shape_524},{t:this.shape_523},{t:this.shape_522},{t:this.shape_521},{t:this.shape_520},{t:this.shape_519},{t:this.shape_518},{t:this.shape_517},{t:this.shape_516},{t:this.shape_515},{t:this.shape_514},{t:this.shape_513},{t:this.shape_512},{t:this.shape_511},{t:this.shape_510},{t:this.shape_509},{t:this.shape_508},{t:this.shape_507},{t:this.shape_506},{t:this.shape_505},{t:this.shape_504},{t:this.shape_503},{t:this.shape_502},{t:this.shape_501},{t:this.shape_500},{t:this.shape_499},{t:this.shape_498},{t:this.shape_497},{t:this.shape_496},{t:this.shape_495},{t:this.shape_494},{t:this.shape_493},{t:this.shape_492},{t:this.shape_491},{t:this.shape_490},{t:this.shape_489},{t:this.shape_488},{t:this.shape_487},{t:this.shape_486},{t:this.shape_485},{t:this.shape_484},{t:this.shape_483},{t:this.shape_482},{t:this.shape_481},{t:this.shape_480},{t:this.shape_479},{t:this.shape_478},{t:this.shape_477},{t:this.shape_476},{t:this.shape_475},{t:this.shape_474},{t:this.shape_473},{t:this.shape_472},{t:this.shape_471},{t:this.shape_470},{t:this.shape_469},{t:this.shape_468},{t:this.shape_467},{t:this.shape_466},{t:this.shape_465},{t:this.shape_464},{t:this.shape_463},{t:this.shape_462},{t:this.shape_461},{t:this.shape_460},{t:this.shape_459},{t:this.shape_458},{t:this.shape_457},{t:this.shape_456},{t:this.shape_455},{t:this.shape_454},{t:this.shape_453},{t:this.shape_452},{t:this.shape_451},{t:this.shape_450},{t:this.shape_449},{t:this.shape_448},{t:this.shape_447},{t:this.shape_446},{t:this.shape_445},{t:this.shape_444},{t:this.shape_443},{t:this.shape_442},{t:this.shape_441},{t:this.shape_440},{t:this.shape_439},{t:this.shape_438},{t:this.shape_437},{t:this.shape_436},{t:this.shape_435},{t:this.shape_434},{t:this.shape_433},{t:this.shape_432},{t:this.shape_431},{t:this.shape_430},{t:this.shape_429},{t:this.shape_428},{t:this.shape_427},{t:this.shape_426},{t:this.shape_425},{t:this.shape_424},{t:this.shape_423},{t:this.shape_422},{t:this.shape_421},{t:this.shape_420},{t:this.shape_419},{t:this.shape_418},{t:this.shape_417},{t:this.shape_416},{t:this.shape_415},{t:this.shape_414},{t:this.shape_413},{t:this.shape_412},{t:this.shape_411},{t:this.shape_410},{t:this.shape_409},{t:this.shape_408},{t:this.shape_407},{t:this.shape_406},{t:this.shape_405},{t:this.shape_404},{t:this.shape_403},{t:this.shape_402},{t:this.shape_401},{t:this.shape_400},{t:this.shape_399},{t:this.shape_398},{t:this.shape_397},{t:this.shape_396},{t:this.shape_395},{t:this.shape_394},{t:this.shape_393},{t:this.shape_392},{t:this.shape_391},{t:this.shape_390},{t:this.shape_389},{t:this.shape_388},{t:this.shape_387},{t:this.shape_386},{t:this.shape_385},{t:this.shape_384},{t:this.shape_383},{t:this.shape_382},{t:this.shape_381},{t:this.shape_380},{t:this.shape_379},{t:this.shape_378},{t:this.shape_377},{t:this.shape_376},{t:this.shape_375},{t:this.shape_374},{t:this.shape_373},{t:this.shape_372},{t:this.shape_371},{t:this.shape_370},{t:this.shape_369},{t:this.shape_368},{t:this.shape_367},{t:this.shape_366},{t:this.shape_365},{t:this.shape_364},{t:this.shape_363},{t:this.shape_362},{t:this.shape_361},{t:this.shape_360},{t:this.shape_359},{t:this.shape_358},{t:this.shape_357},{t:this.shape_356},{t:this.shape_355},{t:this.shape_354},{t:this.shape_353},{t:this.shape_352},{t:this.shape_351},{t:this.shape_350},{t:this.shape_349},{t:this.shape_348},{t:this.shape_347},{t:this.shape_346},{t:this.shape_345},{t:this.shape_344},{t:this.shape_343},{t:this.shape_342},{t:this.shape_341},{t:this.shape_340},{t:this.shape_339},{t:this.shape_338},{t:this.shape_337},{t:this.shape_336},{t:this.shape_335},{t:this.shape_334},{t:this.shape_333},{t:this.shape_332},{t:this.shape_331},{t:this.shape_330},{t:this.shape_329},{t:this.shape_328},{t:this.shape_327},{t:this.shape_326},{t:this.shape_325},{t:this.shape_324},{t:this.shape_323},{t:this.shape_322},{t:this.shape_321},{t:this.shape_320},{t:this.shape_319},{t:this.shape_318},{t:this.shape_317},{t:this.shape_316},{t:this.shape_315},{t:this.shape_314},{t:this.shape_313},{t:this.shape_312},{t:this.shape_311},{t:this.shape_310},{t:this.shape_309},{t:this.shape_308},{t:this.shape_307},{t:this.shape_306},{t:this.shape_305},{t:this.shape_304},{t:this.shape_303},{t:this.shape_302},{t:this.shape_301},{t:this.shape_300},{t:this.shape_299},{t:this.shape_298},{t:this.shape_297},{t:this.shape_296},{t:this.shape_295},{t:this.shape_294},{t:this.shape_293},{t:this.shape_292},{t:this.shape_291},{t:this.shape_290},{t:this.shape_289},{t:this.shape_288},{t:this.shape_287},{t:this.shape_286},{t:this.shape_285},{t:this.shape_284},{t:this.shape_283},{t:this.shape_282},{t:this.shape_281},{t:this.shape_280},{t:this.shape_279},{t:this.shape_278},{t:this.shape_277},{t:this.shape_276},{t:this.shape_275},{t:this.shape_274},{t:this.shape_273},{t:this.shape_272},{t:this.shape_271},{t:this.shape_270},{t:this.shape_269},{t:this.shape_268},{t:this.shape_267},{t:this.shape_266},{t:this.shape_265},{t:this.shape_264},{t:this.shape_263},{t:this.shape_262},{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208},{t:this.shape_207},{t:this.shape_206},{t:this.shape_205},{t:this.shape_204},{t:this.shape_203},{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance_3},{t:this.instance_2}]},10).to({state:[]},10).to({state:[]},58).wait(2));

	// about_me
	this.shape_530 = new cjs.Shape();
	this.shape_530.graphics.f().s("#000000").ss(2.5,1,1).p("AAAp2IAATs");
	this.shape_530.setTransform(731.45,894.4);

	this.instance_4 = new lib.Bitmap13();
	this.instance_4.setTransform(1374,685,0.0837,0.0837);

	this.instance_5 = new lib.Bitmap12();
	this.instance_5.setTransform(1727,578,0.0956,0.0956);

	this.instance_6 = new lib.Bitmap11();
	this.instance_6.setTransform(1607,578,0.0964,0.0964);

	this.shape_531 = new cjs.Shape();
	this.shape_531.graphics.f().s("#000000").ss(2.5,1,1).p("AAAn2IAAPt");
	this.shape_531.setTransform(731.75,634.7);

	this.instance_7 = new lib.OrangeWhiteGradientCreativePortfolioPresentation1();
	this.instance_7.setTransform(-21,-1,1.0008,1.0008);

	this.instance_8 = new lib.Symbol2("synched",0);
	this.instance_8.setTransform(960,540,1,1,0,0,0,960,540);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.shape_531},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.shape_530}]},10).to({state:[]},10).to({state:[]},57).wait(3));

	// Cd_button
	this.next_btn = new lib.Symbol1();
	this.next_btn.name = "next_btn";
	this.next_btn.setTransform(1701.1,889.6,1,1,0,0,0,130,57.6);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2);

	this.back_btn = new lib.backbtn();
	this.back_btn.name = "back_btn";
	this.back_btn.setTransform(1494,937.85,1,1,0,0,0,106.8,34.9);
	new cjs.ButtonHelper(this.back_btn, 0, 1, 2);

	this.next_btn2 = new lib.Symbol1();
	this.next_btn2.name = "next_btn2";
	this.next_btn2.setTransform(1710.8,926.75,1,1,0,0,0,130,57.6);
	new cjs.ButtonHelper(this.next_btn2, 0, 1, 2);

	this.back_btn2 = new lib.backbtn();
	this.back_btn2.name = "back_btn2";
	this.back_btn2.setTransform(1728.25,928.3,1,1,0,0,0,106.8,34.9);
	new cjs.ButtonHelper(this.back_btn2, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.next_btn}]},20).to({state:[{t:this.next_btn2},{t:this.back_btn}]},10).to({state:[{t:this.back_btn2}]},10).to({state:[]},10).to({state:[]},27).wait(3));

	// character_design
	this.shape_532 = new cjs.Shape();
	this.shape_532.graphics.f("#666666").s().p("AgTAUQgHgIAAgMQAAgMAHgHQAIgHALAAQAMAAAHAHQAHAHABAMQgBAMgHAIQgHAHgMAAQgLAAgIgHg");
	this.shape_532.setTransform(1563.15,669.425);

	this.shape_533 = new cjs.Shape();
	this.shape_533.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_533.setTransform(1547.216,660.67);

	this.shape_534 = new cjs.Shape();
	this.shape_534.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAiAAQAcAAAWAKQAVAKAOASQAPAQAGAWQAGAWgBAWIixAAQADAfAUAPQATAQAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZALQgYAMggAAQgiAAgbgOgABCgXQgFgUgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_534.setTransform(1522.7891,660.65);

	this.shape_535 = new cjs.Shape();
	this.shape_535.graphics.f("#666666").s().p("Ag8BsIAAjWIAyABIAAAkQAEgKAIgHQAKgJAOgGQAPgFAUgBIAAAqQgfAAgTANQgTAOgCAiIAABwg");
	this.shape_535.setTransform(1502.3,660.6);

	this.shape_536 = new cjs.Shape();
	this.shape_536.graphics.f("#666666").s().p("Ag9BlQgUgIgNgVQgOgVgBglIAAh7IAyAAIAAB2QABAXAHAOQAIANAMAGQAMAGAOAAQAeAAAQgRQAQgRACgfIAAhzIAyAAIAADWIgyAAIAAgkQgFAJgLAKQgJAJgQAGQgQAGgVABQgWAAgUgJg");
	this.shape_536.setTransform(1479.5,660.875);

	this.shape_537 = new cjs.Shape();
	this.shape_537.graphics.f("#666666").s().p("AgOCHQgTgKgLgUQgJgUgBgdIAAhZIgZAAIAAgqIAZAAIAAhEIAzAAIAABEIA+AAIAAAqIg+AAIAABYQAAAVAHAMQAIAMAUABQAJAAAIgCQAHgBAIgFIAPAjQgKAIgNAFQgNADgQAAQgYAAgRgJg");
	this.shape_537.setTransform(1457.9,657.5);

	this.shape_538 = new cjs.Shape();
	this.shape_538.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_538.setTransform(1434.575,660.425);

	this.shape_539 = new cjs.Shape();
	this.shape_539.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAiAAQAcAAAWAKQAVAKAOASQAPAQAGAWQAGAWgBAWIixAAQADAfAUAPQATAQAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZALQgYAMggAAQgiAAgbgOgABCgXQgFgUgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_539.setTransform(1407.2891,660.65);

	this.shape_540 = new cjs.Shape();
	this.shape_540.graphics.f("#666666").s().p("AgaBrIhhjWIA0AAIBHCdIBHidIA1AAIhiDWg");
	this.shape_540.setTransform(1383,660.65);

	this.shape_541 = new cjs.Shape();
	this.shape_541.graphics.f("#666666").s().p("AhDCLQgXgOgNgZQgNgZgBgiQABgiAMgYQANgaAYgOQAXgNAhgBQAUABAQAFQAQAGAKAJQAKAJAGAKIAAh5IAyAAIAAEsIgyAAIAAgkQgFAKgKAJQgJAJgRAGQgPAGgWABQgggBgYgNgAgxgMQgTARAAAkQAAAjATATQASASAfABQAegBARgPQARgQADgeIAAgYQgDgcgRgQQgRgPgdgBQggABgSATg");
	this.shape_541.setTransform(1355.85,656.575);

	this.shape_542 = new cjs.Shape();
	this.shape_542.graphics.f("#666666").s().p("Ag/BpQgTgGgLgPQgMgPgBgYQAAgZANgPQANgOASgGQAUgHAUABIBOAAQgBgYgOgMQgPgNgbgBQgVAAgUAGQgUAGgQANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQATAEAQALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgXAAgTgHgAguASQgMAJAAAOQAAANAHAHQAIAIAKADQAMAEALAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_542.setTransform(1329,660.625);

	this.shape_543 = new cjs.Shape();
	this.shape_543.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_543.setTransform(1286.675,660.425);

	this.shape_544 = new cjs.Shape();
	this.shape_544.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAjAAQAjAAAbANQAaAOAPAaQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjAAQgjAAgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgSgggBQggABgSASg");
	this.shape_544.setTransform(1259.075,660.65);

	this.shape_545 = new cjs.Shape();
	this.shape_545.graphics.f("#666666").s().p("AgsCYQgRgEgNgGQgMgGgHgGIAXggQAJAGAPAGQAPAGAWAAQALAAANgCQANgDAMgIQAMgIAHgOQAHgNAAgXIAAgRQgEAKgLAJQgKAJgQAGQgQAFgUABQghgBgYgOQgXgNgNgaQgMgYAAgiQAAgiANgZQANgZAXgOQAYgNAggBQAWABAQAFQAPAHAKAJQAKAJAEAJIAAgkIAzAAIAADAQAAAggKAXQgKAWgSAOQgRANgWAHQgWAGgXAAQgWgBgRgEgAgyhiQgSATAAAjQAAAjATASQASATAfAAQAcABASgPQASgPACgfIAAgXQgCgggSgPQgSgPgcAAQggAAgSATg");
	this.shape_545.setTransform(1214.775,665.15);

	this.shape_546 = new cjs.Shape();
	this.shape_546.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_546.setTransform(1187.175,660.425);

	this.shape_547 = new cjs.Shape();
	this.shape_547.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_547.setTransform(1167.925,655.825);

	this.shape_548 = new cjs.Shape();
	this.shape_548.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAjAAQAjAAAbANQAaAOAPAaQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjAAQgjAAgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgSgggBQggABgSASg");
	this.shape_548.setTransform(1148.725,660.65);

	this.shape_549 = new cjs.Shape();
	this.shape_549.graphics.f("#666666").s().p("AgsCYQgRgEgNgGQgMgGgHgGIAXggQAJAGAPAGQAPAGAWAAQALAAANgCQANgDAMgIQAMgIAHgOQAHgNAAgXIAAgRQgEAKgLAJQgKAJgQAGQgQAFgUABQghgBgYgOQgXgNgNgaQgMgYAAgiQAAgiANgZQANgZAXgOQAYgNAggBQAWABAQAFQAPAHAKAJQAKAJAEAJIAAgkIAzAAIAADAQAAAggKAXQgKAWgSAOQgRANgWAHQgWAGgXAAQgWgBgRgEgAgyhiQgSATAAAjQAAAjATASQASATAfAAQAcABASgPQASgPACgfIAAgXQgCgggSgPQgSgPgcAAQggAAgSATg");
	this.shape_549.setTransform(1120.225,665.15);

	this.shape_550 = new cjs.Shape();
	this.shape_550.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_550.setTransform(1077.866,660.67);

	this.shape_551 = new cjs.Shape();
	this.shape_551.graphics.f("#666666").s().p("AhVCbQgLgCgKgFIAOgoIAKACQAEACAFAAQAKAAAKgHQAIgGAGgMIAEgIIAGgMIADgJIhhjWIA0AAIBHCcIBIicIA0AAIh5EIQgLAYgSAMQgRANgXAAQgKAAgJgCg");
	this.shape_551.setTransform(1053.85,665.625);

	this.shape_552 = new cjs.Shape();
	this.shape_552.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAjAAQAjAAAbANQAaAOAPAaQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjAAQgjAAgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgSgggBQggABgSASg");
	this.shape_552.setTransform(1028.775,660.65);

	this.shape_553 = new cjs.Shape();
	this.shape_553.graphics.f("#666666").s().p("AgtDNIgGgBIAAgnQAOAAAKgDQAMgDAFgIQAHgIAAgQIAAgnIAAgzIAAg3IAAgzIAAgmIAxAAIAADlQABAWgJATQgJASgUAMQgRALgfABIgGAAgAAAiXQgIgIAAgOQAAgOAIgIQAHgIAPgBQANABAIAIQAIAIABAOQgBAOgIAIQgIAIgNAAQgPAAgHgIg");
	this.shape_553.setTransform(1007.35,660.725);

	this.shape_554 = new cjs.Shape();
	this.shape_554.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_554.setTransform(990.325,660.425);

	this.shape_555 = new cjs.Shape();
	this.shape_555.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAiAAQAcAAAWAKQAVAKAOASQAPAQAGAWQAGAWgBAWIixAAQADAfAUAPQATAQAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZALQgYAMggAAQgiAAgbgOgABCgXQgFgUgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_555.setTransform(963.0391,660.65);

	this.shape_556 = new cjs.Shape();
	this.shape_556.graphics.f("#666666").s().p("AhCCLQgYgOgNgZQgNgZgBgiQABgiAMgYQANgaAYgOQAXgNAhgBQAVABAPAFQAQAGALAJQAJAJAGAKIAAh5IAyAAIAAEsIgyAAIAAgkQgFAKgJAJQgLAJgQAGQgPAGgWABQgggBgXgNgAgygMQgSARAAAkQAAAjASATQASASAgABQAegBARgPQARgQADgeIAAgYQgDgcgRgQQgRgPgegBQgfABgTATg");
	this.shape_556.setTransform(1674.15,604.675);

	this.shape_557 = new cjs.Shape();
	this.shape_557.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_557.setTransform(1647.125,608.525);

	this.shape_558 = new cjs.Shape();
	this.shape_558.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQANgOASgGQAUgHATABIBPAAQgBgYgOgMQgPgNgbgBQgVAAgUAGQgTAGgRANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgWAAgUgHgAguASQgMAJAAAOQAAANAHAHQAIAIAKADQAMAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_558.setTransform(1619.7,608.725);

	this.shape_559 = new cjs.Shape();
	this.shape_559.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_559.setTransform(1570.666,608.77);

	this.shape_560 = new cjs.Shape();
	this.shape_560.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_560.setTransform(1545.425,608.525);

	this.shape_561 = new cjs.Shape();
	this.shape_561.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_561.setTransform(1517.825,608.75);

	this.shape_562 = new cjs.Shape();
	this.shape_562.graphics.f("#666666").s().p("Ah0CZIAAksIAyAAIAAAkQAFgKAKgJQAKgJAPgGQAQgGAWgBQAgABAYANQAXAOANAZQANAZAAAiQAAAigMAYQgNAagXAOQgYANghABQgUgBgQgFQgQgGgKgJQgLgJgFgKIAAB5gAgthiQgSAPgDAgIAAAYQADAeASAPQASAPAbAAQAggBASgTQATgSAAgjQAAgjgSgTQgSgSghgBQgbAAgSAPg");
	this.shape_562.setTransform(1490.075,612.825);

	this.shape_563 = new cjs.Shape();
	this.shape_563.graphics.f("#666666").s().p("Ag+BpQgUgGgMgPQgLgPgBgYQAAgZANgPQAMgOAUgGQATgHATABIBPAAQgBgYgPgMQgOgNgagBQgVAAgVAGQgTAGgRANIgUgiQALgJAQgHQAPgIATgEQASgDATAAQAQAAAUAEQASAEARALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgUAJgaAAQgVAAgTgHgAguASQgLAJgBAOQAAANAHAHQAIAIAKADQALAEAMAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgZAAgLAKg");
	this.shape_563.setTransform(1461.9,608.725);

	this.shape_564 = new cjs.Shape();
	this.shape_564.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWAKQAVALAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAQQATAPAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAWIB/AAIAAAAg");
	this.shape_564.setTransform(1435.6891,608.75);

	this.shape_565 = new cjs.Shape();
	this.shape_565.graphics.f("#666666").s().p("AA9BrIg9iaIg8CaIg2AAIhVjWIA2AAIA9CbIA9ibIAuAAIA+CbIA8ibIA2AAIhVDWg");
	this.shape_565.setTransform(1403.9,608.75);

	this.shape_566 = new cjs.Shape();
	this.shape_566.graphics.f("#666666").s().p("AgsCYQgRgEgNgGQgMgGgHgGIAXggQAJAHAPAFQAPAGAWAAQALAAANgDQANgCAMgIQAMgIAHgOQAHgOAAgWIAAgRQgEAKgLAJQgKAJgQAFQgQAGgUABQghgBgYgOQgXgOgNgZQgMgYAAgiQAAgiANgZQANgZAXgOQAYgOAgAAQAWAAAQAHQAPAFAKAKQAKAJAEAJIAAgkIAzAAIAADAQAAAhgKAWQgKAWgSAOQgRAOgWAFQgWAHgXAAQgWAAgRgFgAgyhiQgSATAAAjQAAAjATASQASATAfABQAcAAASgPQASgPACgeIAAgZQgCgfgSgPQgSgPgcAAQggAAgSATg");
	this.shape_566.setTransform(1344.775,613.25);

	this.shape_567 = new cjs.Shape();
	this.shape_567.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_567.setTransform(1317.175,608.525);

	this.shape_568 = new cjs.Shape();
	this.shape_568.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_568.setTransform(1297.925,603.925);

	this.shape_569 = new cjs.Shape();
	this.shape_569.graphics.f("#666666").s().p("AgsCYQgRgEgNgGQgMgGgHgGIAXggQAJAHAPAFQAPAGAWAAQALAAANgDQANgCAMgIQAMgIAHgOQAHgOAAgWIAAgRQgEAKgLAJQgKAJgQAFQgQAGgUABQghgBgYgOQgXgOgNgZQgMgYAAgiQAAgiANgZQANgZAXgOQAYgOAgAAQAWAAAQAHQAPAFAKAKQAKAJAEAJIAAgkIAzAAIAADAQAAAhgKAWQgKAWgSAOQgRAOgWAFQgWAHgXAAQgWAAgRgFgAgyhiQgSATAAAjQAAAjATASQASATAfABQAcAAASgPQASgPACgeIAAgZQgCgfgSgPQgSgPgcAAQggAAgSATg");
	this.shape_569.setTransform(1277.925,613.25);

	this.shape_570 = new cjs.Shape();
	this.shape_570.graphics.f("#666666").s().p("Ag8BsIAAjWIAyAAIAAAkQAEgJAIgIQAKgIAOgFQAPgGAUgBIAAAqQgfgBgTAOQgTAOgCAhIAABxg");
	this.shape_570.setTransform(1257.05,608.7);

	this.shape_571 = new cjs.Shape();
	this.shape_571.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_571.setTransform(1234.225,608.75);

	this.shape_572 = new cjs.Shape();
	this.shape_572.graphics.f("#666666").s().p("Ag2CbIAAisIgZAAIABgqIAYAAIAAgKQABgdAKgSQAKgTATgKQARgJAXAAQARAAANAEQANAEALAHIgRAjIgMgFQgHgCgJgBQgUAAgKALQgJALAAAVIAAAKIBAAAIAAAqIhAAAIAACsg");
	this.shape_572.setTransform(1212.8,604);

	this.shape_573 = new cjs.Shape();
	this.shape_573.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_573.setTransform(1167.566,608.77);

	this.shape_574 = new cjs.Shape();
	this.shape_574.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWAKQAVALAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAQQATAPAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAWIB/AAIAAAAg");
	this.shape_574.setTransform(1143.1391,608.75);

	this.shape_575 = new cjs.Shape();
	this.shape_575.graphics.f("#666666").s().p("AgaBrIhhjWIA0AAIBHCdIBHidIA1AAIhiDWg");
	this.shape_575.setTransform(1118.85,608.75);

	this.shape_576 = new cjs.Shape();
	this.shape_576.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_576.setTransform(1094.225,608.75);

	this.shape_577 = new cjs.Shape();
	this.shape_577.graphics.f("#666666").s().p("AgYCWIAAkrIAxAAIAAErg");
	this.shape_577.setTransform(1075.325,604.45);

	this.shape_578 = new cjs.Shape();
	this.shape_578.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_578.setTransform(1032.625,608.75);

	this.shape_579 = new cjs.Shape();
	this.shape_579.graphics.f("#666666").s().p("AA7CWIAAh2QgBgXgHgNQgIgNgMgGQgMgGgOAAQgeAAgQASQgQAQgBAgIAABxIgzAAIAAkrIAzAAIAAB6QAEgJALgKQAJgKAQgFQAQgHAVAAQAVAAAVAJQAUAIAOAVQAOAVABAkIAAB7g");
	this.shape_579.setTransform(1004.95,604.45);

	this.shape_580 = new cjs.Shape();
	this.shape_580.graphics.f("#666666").s().p("AA9BrIg9iaIg8CaIg2AAIhUjWIA1AAIA9CbIA9ibIAvAAIA8CbIA9ibIA2AAIhUDWg");
	this.shape_580.setTransform(970.6,608.75);

	this.shape_581 = new cjs.Shape();
	this.shape_581.graphics.f("#666666").s().p("Ag2CbIAAisIgYAAIAAgqIAYAAIAAgLQABgbALgTQAJgTATgJQARgKAYAAQAQAAANAEQANAEALAHIgQAjIgNgFQgHgDgJAAQgVAAgJAMQgJAKAAAUIAAALIBAAAIgBAqIg/AAIAACsg");
	this.shape_581.setTransform(1680.05,552.1);

	this.shape_582 = new cjs.Shape();
	this.shape_582.graphics.f("#666666").s().p("Ag8BsIAAjWIAyAAIAAAkQAEgIAJgJQAJgIAOgFQAPgGAUgBIAAAqQgfgBgTAOQgTAOgCAiIAABwg");
	this.shape_582.setTransform(1662.75,556.8);

	this.shape_583 = new cjs.Shape();
	this.shape_583.graphics.f("#666666").s().p("Ag+BpQgUgGgMgPQgLgPgBgYQAAgZANgPQAMgOAUgGQASgHAUABIBPAAQgBgYgPgMQgOgNgagBQgVAAgVAGQgTAGgRANIgUgiQALgJAQgHQAPgIATgEQASgDATAAQAQAAAUAEQASAEARALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgaAAQgVAAgTgHgAgvASQgKAJgBAOQAAANAHAHQAIAIAKADQALAEAMAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgZAAgMAKg");
	this.shape_583.setTransform(1640.1,556.825);

	this.shape_584 = new cjs.Shape();
	this.shape_584.graphics.f("#666666").s().p("AA9BsIg9ibIg8CbIg2AAIhVjWIA2AAIA9CZIA9iZIAvAAIA9CZIA8iZIA2AAIhVDWg");
	this.shape_584.setTransform(1609,556.85);

	this.shape_585 = new cjs.Shape();
	this.shape_585.graphics.f("#666666").s().p("AhDCLQgXgOgNgZQgNgZAAgiQAAgiAMgYQANgaAXgOQAYgNAhgBQAUABAQAFQAQAGAKAJQALAJAEAKIAAh5IA0AAIAAEsIg0AAIAAgkQgEAKgJAJQgLAJgPAGQgQAGgWABQgggBgYgNgAgygMQgRARgBAkQABAjARATQASASAgABQAegBARgPQASgQABgeIAAgYQgCgcgRgQQgRgPgdgBQggABgTATg");
	this.shape_585.setTransform(1574.3,552.775);

	this.shape_586 = new cjs.Shape();
	this.shape_586.graphics.f("#666666").s().p("Ag+BpQgUgGgLgPQgMgPgBgYQABgZAMgPQANgOASgGQAUgHATABIBPAAQgBgYgOgMQgQgNgZgBQgWAAgUAGQgTAGgRANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQATAEARALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgXAAgSgHgAguASQgMAJAAAOQAAANAHAHQAHAIALADQALAEAMAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_586.setTransform(1526,556.825);

	this.shape_587 = new cjs.Shape();
	this.shape_587.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_587.setTransform(1479.066,556.87);

	this.shape_588 = new cjs.Shape();
	this.shape_588.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_588.setTransform(1462.175,552.025);

	this.shape_589 = new cjs.Shape();
	this.shape_589.graphics.f("#666666").s().p("Ag8BsIAAjWIAyAAIAAAkQAEgIAJgJQAJgIAOgFQAPgGAUgBIAAAqQgfgBgTAOQgTAOgCAiIAABwg");
	this.shape_589.setTransform(1427.4,556.8);

	this.shape_590 = new cjs.Shape();
	this.shape_590.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagOAigBQAcABAWAJQAVALAOARQAPASAGAVQAGAWgBAWIixAAQADAfAUAQQATAQAeAAQAUgBAQgHQAQgJAIgKIAfAZQgPAVgZAKQgYALggAAQgiABgbgOgABCgXQgFgTgQgNQgQgMgZgBQgYABgRALQgRAMgHAVIB/AAIAAAAg");
	this.shape_590.setTransform(1404.8891,556.85);

	this.shape_591 = new cjs.Shape();
	this.shape_591.graphics.f("#666666").s().p("AgPCHQgSgLgLgTQgKgUAAgdIAAhZIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIBAAAIAAAqIhAAAIAABYQAAAVAIAMQAIANATAAQAKAAAHgBQAJgCAHgFIAQAjQgLAJgNADQgNAEgQAAQgYAAgSgJg");
	this.shape_591.setTransform(1383.7,553.7);

	this.shape_592 = new cjs.Shape();
	this.shape_592.graphics.f("#666666").s().p("AgzBjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAbgOAigBQAhAAAZANQAZAMAPAXIgmAZQgJgOgQgHQgPgIgUAAQggAAgSATQgTASAAAfQAAAgATASQASASAgABQAUAAAPgHQAQgIAJgOIAmAZQgPAXgZAMQgZAMghAAQgiABgbgOg");
	this.shape_592.setTransform(1362.375,556.85);

	this.shape_593 = new cjs.Shape();
	this.shape_593.graphics.f("#666666").s().p("Ag/BpQgSgGgNgPQgLgPgBgYQABgZAMgPQANgOASgGQATgHAUABIBPAAQgBgYgPgMQgPgNgZgBQgWAAgUAGQgTAGgRANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQATAEARALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgXAAgTgHgAguASQgMAJAAAOQAAANAHAHQAHAIALADQALAEAMAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgZAAgLAKg");
	this.shape_593.setTransform(1336.55,556.825);

	this.shape_594 = new cjs.Shape();
	this.shape_594.graphics.f("#666666").s().p("Ag9BsIAAjWIAzAAIAAAkQAFgIAHgJQAKgIAOgFQAPgGAVgBIAAAqQgggBgUAOQgSAOgCAiIAABwg");
	this.shape_594.setTransform(1316.75,556.8);

	this.shape_595 = new cjs.Shape();
	this.shape_595.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQABgZAMgPQAMgOATgGQATgHAVABIBOAAQgBgYgOgMQgQgNgagBQgUAAgUAGQgVAGgQANIgVgiQALgJAQgHQAQgIASgEQATgDATAAQARAAASAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgTAJgaAAQgXAAgTgHgAgvASQgLAJAAAOQAAANAIAHQAGAIAMADQAKAEAMAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgNAKg");
	this.shape_595.setTransform(1294.1,556.825);

	this.shape_596 = new cjs.Shape();
	this.shape_596.graphics.f("#666666").s().p("AA7CXIAAh3QAAgYgIgMQgIgOgMgFQgMgGgNAAQgfABgQARQgQAQgBAgIAAByIgyAAIAAktIAyAAIAAB7QAEgJALgKQAJgJAQgHQAPgFAWgBQAWAAAUAIQAVAJANAVQAOAVAAAkIAAB8g");
	this.shape_596.setTransform(1267.6,552.55);

	this.shape_597 = new cjs.Shape();
	this.shape_597.graphics.f("#666666").s().p("AgzBjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAbgOAigBQAhAAAZANQAZAMAPAXIgmAZQgJgOgQgHQgPgIgUAAQggAAgSATQgTASAAAfQAAAgATASQASASAgABQAUAAAPgHQAQgIAJgOIAmAZQgPAXgZAMQgZAMghAAQgiABgbgOg");
	this.shape_597.setTransform(1242.425,556.85);

	this.shape_598 = new cjs.Shape();
	this.shape_598.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_598.setTransform(1196.016,556.87);

	this.shape_599 = new cjs.Shape();
	this.shape_599.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_599.setTransform(1179.125,552.025);

	this.shape_600 = new cjs.Shape();
	this.shape_600.graphics.f("#666666").s().p("AA7CXIAAh3QAAgYgIgMQgIgOgMgFQgMgGgOAAQgeABgQARQgQAQgBAgIAAByIgyAAIAAktIAyAAIAAB7QAEgJALgKQAJgJAQgHQAQgFAVgBQAWAAAUAIQAVAJANAVQAOAVABAkIAAB8g");
	this.shape_600.setTransform(1159.95,552.55);

	this.shape_601 = new cjs.Shape();
	this.shape_601.graphics.f("#666666").s().p("AgOCHQgTgLgLgTQgJgUgBgdIAAhZIgZAAIAAgqIAZAAIAAhEIAzAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAHAMQAIANAUAAQAJAAAIgBQAHgCAIgFIAPAjQgKAJgNADQgNAEgQAAQgYAAgRgJg");
	this.shape_601.setTransform(1137.05,553.7);

	this.shape_602 = new cjs.Shape();
	this.shape_602.graphics.f("#666666").s().p("AgWAxIgBAAIgCAAIgBgCIAAgDIACgCQAJgJAEgJQAFgKABgJQgKgCgGgGQgFgHAAgLQAAgNAHgGQAHgIAMAAQAMAAAIAIQAHAHAAAMQAAAMgDAMQgEANgLALQgKAMgVAKg");
	this.shape_602.setTransform(1100.0125,567.8);

	this.shape_603 = new cjs.Shape();
	this.shape_603.graphics.f("#666666").s().p("AgPCHQgSgLgKgTQgLgUAAgdIAAhZIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIBAAAIAAAqIhAAAIAABYQAAAVAIAMQAIANATAAQAKAAAHgBQAJgCAHgFIAQAjQgLAJgNADQgNAEgQAAQgYAAgSgJg");
	this.shape_603.setTransform(1085.35,553.7);

	this.shape_604 = new cjs.Shape();
	this.shape_604.graphics.f("#666666").s().p("Ag9BlQgUgIgOgVQgNgVAAglIAAh7IAxAAIAAB2QAAAXAIAOQAIANALAGQAMAGAOAAQAfAAAQgRQAQgRABgfIAAhzIAzAAIAADWIgzAAIAAgkQgEAJgKAKQgKAJgQAGQgQAGgVABQgVAAgVgJg");
	this.shape_604.setTransform(1061.6,557.075);

	this.shape_605 = new cjs.Shape();
	this.shape_605.graphics.f("#666666").s().p("Ah0CZIAAksIAyAAIAAAkQAFgKAKgJQAKgJAPgGQAQgGAWgBQAgABAYANQAXAOANAZQANAZAAAiQAAAigMAYQgNAagXAOQgYANghABQgUgBgQgFQgQgGgKgJQgLgJgFgKIAAB5gAgthiQgSAPgDAgIAAAYQADAeASAPQASAPAbAAQAggBASgTQATgSAAgjQAAgjgSgTQgSgSghgBQgbAAgSAPg");
	this.shape_605.setTransform(1033.925,560.925);

	this.shape_606 = new cjs.Shape();
	this.shape_606.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_606.setTransform(1013.925,552.025);

	this.shape_607 = new cjs.Shape();
	this.shape_607.graphics.f("#666666").s().p("AgYCXIAAktIAxAAIAAEtg");
	this.shape_607.setTransform(1003.075,552.55);

	this.shape_608 = new cjs.Shape();
	this.shape_608.graphics.f("#666666").s().p("AgYCXIAAktIAxAAIAAEtg");
	this.shape_608.setTransform(992.275,552.55);

	this.shape_609 = new cjs.Shape();
	this.shape_609.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_609.setTransform(981.475,552.025);

	this.shape_610 = new cjs.Shape();
	this.shape_610.graphics.f("#666666").s().p("AhoCXIAAktIAzAAIAAEAICeAAIAAAtg");
	this.shape_610.setTransform(962.975,552.55);

	this.shape_611 = new cjs.Shape();
	this.shape_611.graphics.f("#666666").s().p("Ag2CbIAAitIgZAAIABgpIAYAAIAAgLQABgcAKgSQAKgTATgKQARgJAXAAQARAAANAEQANAEALAHIgRAkIgMgGQgHgDgJABQgUgBgKALQgJAMAAATIAAALIBAAAIAAApIhAAAIAACtg");
	this.shape_611.setTransform(1679.9,500.2);

	this.shape_612 = new cjs.Shape();
	this.shape_612.graphics.f("#666666").s().p("Ag9BiQgagNgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAjAAQAjAAAbANQAaAOAPAaQAOAZABAhQgBAigOAZQgPAagaANQgbAPgjAAQgjAAgagPgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgSgggBQggABgSASg");
	this.shape_612.setTransform(1657.175,504.95);

	this.shape_613 = new cjs.Shape();
	this.shape_613.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_613.setTransform(1587.075,504.725);

	this.shape_614 = new cjs.Shape();
	this.shape_614.graphics.f("#666666").s().p("Ag5BiQgagNgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAiAAQAcAAAWAKQAVAKAOASQAPAQAGAWQAGAWgBAWIixAAQADAfAUAPQATAQAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZALQgYAMggAAQgiAAgbgPgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_614.setTransform(1559.7891,504.95);

	this.shape_615 = new cjs.Shape();
	this.shape_615.graphics.f("#666666").s().p("ACPBuIAAh2QAAgXgHgOQgIgNgMgGQgMgGgOAAQgiABgPATQgQATABAgIAABtIgyAAIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgfABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAWgBQARAAAQAFQAQAFANALQANAMAHATQAFgMALgMQALgMARgHQARgIAYgBQAWAAAVAJQAUAIAOAVQANAVABAlIAAB7g");
	this.shape_615.setTransform(1524.125,504.725);

	this.shape_616 = new cjs.Shape();
	this.shape_616.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_616.setTransform(1490.016,504.97);

	this.shape_617 = new cjs.Shape();
	this.shape_617.graphics.f("#666666").s().p("AgPCGQgSgJgLgUQgJgUgBgdIAAhZIgZAAIAAgqIAZAAIAAhEIAzAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAHAMQAIAMAUABQAIAAAJgCQAHgBAIgFIAPAjQgKAIgNAFQgNADgQAAQgYAAgSgKg");
	this.shape_617.setTransform(1469.5,501.8);

	this.shape_618 = new cjs.Shape();
	this.shape_618.graphics.f("#666666").s().p("Ag2CbIAAitIgZAAIABgpIAYAAIAAgLQABgcAKgSQAKgTATgKQARgJAYAAQAQAAANAEQANAEALAHIgQAkIgNgGQgHgDgJABQgUgBgKALQgJAMAAATIAAALIBAAAIgBApIg/AAIAACtg");
	this.shape_618.setTransform(1451.55,500.2);

	this.shape_619 = new cjs.Shape();
	this.shape_619.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQAMgOATgGQAUgHAUABIBOAAQgBgYgOgMQgPgNgbgBQgUAAgUAGQgVAGgQANIgVgiQAMgJAPgHQAQgIASgEQATgDATAAQARAAASAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgWAAgUgHgAgvASQgLAJAAAOQAAANAIAHQAHAIAKADQAMAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgNAKg");
	this.shape_619.setTransform(1428.55,504.925);

	this.shape_620 = new cjs.Shape();
	this.shape_620.graphics.f("#666666").s().p("Ag9BsIAAjWIAzABIAAAkQAEgKAJgHQAJgJAOgGQAPgFAUgBIAAAqQgfAAgUANQgSAOgCAiIAABwg");
	this.shape_620.setTransform(1408.75,504.9);

	this.shape_621 = new cjs.Shape();
	this.shape_621.graphics.f("#666666").s().p("AgzBiQgagNgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAbgNAiAAQAhAAAZAMQAZAMAPAXIgmAZQgJgOgQgIQgPgHgUAAQggABgSASQgTASAAAfQAAAgATASQASASAgABQAUAAAPgHQAQgIAJgOIAmAZQgPAXgZAMQgZANghAAQgiAAgbgPg");
	this.shape_621.setTransform(1387.525,504.95);

	this.shape_622 = new cjs.Shape();
	this.shape_622.graphics.f("#666666").s().p("Ag5BiQgagNgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAiAAQAcAAAWAKQAVAKAOASQAPAQAGAWQAGAWgBAWIixAAQADAfAUAPQATAQAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZALQgYAMggAAQgiAAgbgPgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_622.setTransform(1319.4391,504.95);

	this.shape_623 = new cjs.Shape();
	this.shape_623.graphics.f("#666666").s().p("AA7CXIAAh3QgBgXgHgNQgIgNgMgGQgLgGgPAAQgeAAgQASQgQAQgBAfIAABzIgyAAIAAksIAyAAIAAB6QAEgKALgJQAJgJAQgHQAPgFAWgBQAVAAAVAJQAVAIANAVQAOAVAAAkIAAB8g");
	this.shape_623.setTransform(1292.25,500.65);

	this.shape_624 = new cjs.Shape();
	this.shape_624.graphics.f("#666666").s().p("AgOCGQgTgJgLgUQgJgUgBgdIAAhZIgYAAIAAgqIAYAAIAAhEIAzAAIAABEIA+AAIAAAqIg+AAIAABYQAAAVAHAMQAIAMAUABQAIAAAJgCQAHgBAIgFIAPAjQgKAIgNAFQgNADgQAAQgYAAgRgKg");
	this.shape_624.setTransform(1269.35,501.8);

	this.shape_625 = new cjs.Shape();
	this.shape_625.graphics.f("#666666").s().p("AhVCbQgKgCgKgFIANgoIAJACQAFACAFAAQALAAAJgHQAIgGAGgMIAEgIIAFgMIAFgJIhijWIA1AAIBGCcIBIicIA0AAIh5EIQgLAYgRAMQgSANgXAAQgKAAgJgCg");
	this.shape_625.setTransform(1203.5,509.925);

	this.shape_626 = new cjs.Shape();
	this.shape_626.graphics.f("#666666").s().p("AgaCSQgPgGgKgJQgKgJgFgKIAAAkIgyAAIAAksIAyAAIAAB5QAFgKALgJQAKgJAQgGQAQgFAUgBQAhABAYANQAXAOANAaQAMAYAAAiQAAAigNAZQgNAZgXAOQgYANggABQgWgBgQgGgAgtgRQgSAPgDAeIAAAYQADAgASAPQASAPAbAAQAhgBASgSQASgTAAgjQAAgjgTgSQgSgTgggBQgbAAgSAPg");
	this.shape_626.setTransform(1178.375,500.875);

	this.shape_627 = new cjs.Shape();
	this.shape_627.graphics.f("#666666").s().p("AhDCLQgXgOgNgZQgNgZAAgiQAAgiAMgYQANgaAXgOQAYgNAhgBQAVABAPAFQAQAGALAJQAJAJAFAKIAAh5IA0AAIAAEsIg0AAIAAgkQgEAKgJAJQgLAJgPAGQgQAGgWABQgggBgYgNgAgygMQgRARgBAkQABAjARATQATASAfABQAegBARgPQARgQACgeIAAgYQgCgcgRgQQgRgPgdgBQggABgTATg");
	this.shape_627.setTransform(1106.85,500.875);

	this.shape_628 = new cjs.Shape();
	this.shape_628.graphics.f("#666666").s().p("Ag5BiQgagNgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagNAiAAQAcAAAWAKQAVAKAOASQAPAQAGAWQAGAWgBAWIixAAQADAfAUAPQATAQAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZALQgYAMggAAQgiAAgbgPgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_628.setTransform(1080.1391,504.95);

	this.shape_629 = new cjs.Shape();
	this.shape_629.graphics.f("#666666").s().p("Ag8BsIAAjWIAyABIAAAkQAEgKAJgHQAJgJAOgGQAPgFAUgBIAAAqQgfAAgUANQgSAOgCAiIAABwg");
	this.shape_629.setTransform(1059.65,504.9);

	this.shape_630 = new cjs.Shape();
	this.shape_630.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_630.setTransform(1045.175,500.125);

	this.shape_631 = new cjs.Shape();
	this.shape_631.graphics.f("#666666").s().p("Ah0CZIAAksIAyAAIAAAkQAFgKAKgJQAKgJAPgGQAQgGAWgBQAgABAYANQAXAOANAZQANAZAAAiQAAAigMAYQgNAagXAOQgYANghABQgUgBgQgFQgQgGgKgJQgLgJgFgKIAAB5gAgthiQgSAPgDAgIAAAYQADAeASAPQASAPAbAAQAggBASgTQATgSAAgjQAAgjgSgTQgSgSghgBQgbAAgSAPg");
	this.shape_631.setTransform(1025.925,509.025);

	this.shape_632 = new cjs.Shape();
	this.shape_632.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_632.setTransform(999.466,504.97);

	this.shape_633 = new cjs.Shape();
	this.shape_633.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_633.setTransform(974.225,504.725);

	this.shape_634 = new cjs.Shape();
	this.shape_634.graphics.f("#666666").s().p("AgYCXIAAksIAxAAIAAEsg");
	this.shape_634.setTransform(955.025,500.65);

	this.shape_635 = new cjs.Shape();
	this.shape_635.graphics.f("#FB5700").s().p("ABSEtQgCgDgHgfIgShNIhvAAIgSBMQgHAdgDADQgFACgIgBIgTgEQgPgFgJAAQgKABgGADIgGACQgBAAAAgBQgBAAAAAAQAAAAgBgBQAAAAAAAAIgDgEIgCgFQAAAAAAgBQgBAAAAAAQgBgBAAAAQgBAAgBAAQAAAAAAAAQAAAAAAAAQgBgBAAAAQAAAAAAgBIAAgFIAAgGIABgGIAAgCIAKg5IAViEIAViCIAKg+IADgKQACgHAEgFQACgFAEgWIAJg1IAJgyIAGgaQADgDAUgBIAtgCQAZgBAUACQAUABADAEQADAIARBUIAnDBIAmDAIAQBUIAAACIgBAGIgDAHQgCADgEADQgDADgGAAIgLACIgGADIgEACIgDADQgEACgKACIgWADQgLAAgEgEgAgLgZIgXBwIBCAAIgYhwIgJgwg");
	this.shape_635.setTransform(1576.1125,343.4438);

	this.shape_636 = new cjs.Shape();
	this.shape_636.graphics.f("#FB5700").s().p("AA3ErIgKgDQgGgCAAgBIAAgJQgOgfgbhXIgkhpIAACfIgBBJQAAABgFACIgLADQgGACgFgCQgEgCgKAAIgTACIgMABIgPgCIgMgBIgCAAIgFABQgBAAgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBIgBgqIgChlIgChtIgChHIgBg+IAAhXIAChQQABgiADgEQAAgBAIAAIARAAIAIAAQAcgCAsgBIACABIABACIABAFIABABIACAEIABAFIBKDtIAAhjIAAgaIAAgvIAAgvQAAgVABgCIACgEIADgGIABgCIACgBQAqABAeACIAIAAIAQAAQAIAAACABQABAEACAiIABBQIABBXIgCA+IgBBHIgCBtIgDBlIgBAqQAAABAAAAQAAABAAAAQAAABgBAAQAAAAgBAAIgGgBIgDAAIgKABIgQACIgLgBIgTgCQgKAAgFACIgGABIgFgBg");
	this.shape_636.setTransform(1541.55,343.5071);

	this.shape_637 = new cjs.Shape();
	this.shape_637.graphics.f("#FB5700").s().p("AA4ErIgLgDQgGgCAAgBIAAgJQgOgfgbhXIgkhpIAACfIgBBJQAAABgFACIgLADQgHACgEgCQgEgCgKAAIgTACIgMABIgQgCIgLgBIgCAAIgGABQAAAAgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBIgBgqIgChlIgChtIgChHIgBg+IAAhXIAChQQACgiACgEQAAgBAIAAIARAAIAIAAQAdgCArgBIADABIAAACIABAFIABABIACAEIABAFIBKDtIAAhjIAAgaIAAgvIAAgvQAAgVABgCIACgEIACgGIABgCIADgBQArABAdACIAIAAIAQAAQAIAAABABQACAEACAiIABBQIABBXIgBA+IgCBHIgDBtIgCBlIgBAqQAAABAAAAQAAABAAAAQAAABgBAAQAAAAgBAAIgGgBIgCAAIgLABIgQACIgLgBIgTgCQgKAAgFACIgGABIgEgBg");
	this.shape_637.setTransform(1508.95,343.5071);

	this.shape_638 = new cjs.Shape();
	this.shape_638.graphics.f("#FB5700").s().p("ABSEtQgCgDgHgfIgShNIhvAAIgSBMQgHAdgDADQgFACgIgBIgTgEQgPgFgJAAQgKABgGADIgGACQgBAAAAgBQgBAAAAAAQgBAAAAgBQAAAAAAAAIgDgEIgCgFQAAAAAAgBQgBAAAAAAQgBgBAAAAQgBAAgBAAQAAAAAAAAQAAAAAAAAQgBgBAAAAQAAAAAAgBIAAgFIAAgGIABgGIAAgCIAKg5IAViEIAViCIAKg+IADgKQACgHAEgFQACgFAEgWIAJg1IAJgyIAGgaQADgDAUgBIAtgCQAZgBAUACQAUABADAEQADAIARBUIAnDBIAmDAIAQBUIAAACIgBAGIgDAHQgCADgEADQgDADgGAAIgLACIgGADIgEACIgDADQgEACgKACIgWADQgLAAgEgEgAgLgZIgXBwIBCAAIgYhwIgJgwg");
	this.shape_638.setTransform(1474.3625,343.4438);

	this.shape_639 = new cjs.Shape();
	this.shape_639.graphics.f("#FB5700").s().p("AgGA0IhdAAIgoAAIAAhmIArAAIBggBIBfAAQAqAAACABIAAAJIAAAOIgBAOIgBAGIgBAFQAAAAAAABQAAAAAAABQAAAAAAAAQABAAAAABIABAFIAAAJQgBAEgBACQgDABABAFIACAJIADAHQABABAAAAQAAAAAAABQAAAAAAABQAAAAgBABIgEADIgFACIgsAAIhcAAg");
	this.shape_639.setTransform(1418.85,344.925);

	this.shape_640 = new cjs.Shape();
	this.shape_640.graphics.f("#FB5700").s().p("AgyEqIgDgBIgTAAIgLABIgMABQgHAAgFgCIgBAAIgNAAIgDAAIgEAAIAAgUIAAgCIABgHIAAgXIgBgOIAAgTIgDiMIgChlIgBg+IABhXQAAgvABghQABgiACgEQABgCAIAAIARAAQAOAAASACQASABAYAAIABABIACABIAAABQAAADADAEIACADIABAUIAAApIAAAsIAAAHIgBAZIAAABIABCGIACCqIABAgICXgBIAAAFIAAALIAAAMIgBAHQAAADABAGIABAJIAAAIIgBALIgBAOIgBAOIAAAGIihAAIgLACIgDAAIgHgBg");
	this.shape_640.setTransform(1367.5292,343.9);

	this.shape_641 = new cjs.Shape();
	this.shape_641.graphics.f("#FB5700").s().p("AhOEpQgEgCgKABIgTABIgMABQgHAAgFgBIgIgCIgDABIgFABQgBAAgBAAQAAgBAAAAQgBgBAAAAQAAgBAAgBIgBgqIgChkIgChuIgChGIgBg+IABhYQAAguABghQABgiACgFQABgBAIABIARgBIAgABIAEABIDhAFIAEADIAKAHIAJAIQAFAFAAACIAAAfIgBBKIAABMIgBAnQAAADgDAFIgHAJIgIAIIgEAEIgEAAIgLACIgMACIgJAAIgTAAIAkB/IAiB9IAOA2IgKADIgCAAIgHgBIgIgBIgHgBIgNgBIgIgCIgGAAIgMADIgUABIgVACIgIAAIhPk1IgKAAIACDCIACBPIAAAfIgFADIgJADIgLABIgDABIgGgCgAgwiiIgBAgIAFAAIAKAAIALAAIAJAAIAOABQAHAAAGACIAKAAIALgCIAIgCQABAAAAgFIAAgNIgBgNIAAgGQAAgBgOAAIgdgBIgdABIgNgCIgFgBg");
	this.shape_641.setTransform(1336.4417,343.6563);

	this.shape_642 = new cjs.Shape();
	this.shape_642.graphics.f("#FB5700").s().p("AAbEpIgDgBIgTAAIgKABIgMABQgHAAgGgCIgBAAIgMAAIgDAAIg1AAIAAgTIABgEIABgKIABgKIgBgHQgCgDAAgHIAAgOIACgNIAAgFIAvAAIgDiJIgChgIgBhKIABhlIgvAAIAAgFIAAgLIgBgNIgBgKQgBgDAAgGIABgLIABgHIAAgFIgBgFIAAgIIABgHIAAgDIA2AAIAHAAIAQAAIAaABIBnABIABAFIABANIAAAOQAAAGgCADQgBADAAAFIABAKIACAKIAAADIAAAUIgwAAIAAAaIgBAHIAAAaIAAABIAACdIgBC+IAxgBIAAADIAAAHIAAAIIAAAFQgBADABAHIABAJIAAAIIgBAKIgBAPIAAANIAAAGIg7AAIgJACIgCABIgGgCg");
	this.shape_642.setTransform(1308.2542,343.9063);

	this.shape_643 = new cjs.Shape();
	this.shape_643.graphics.f("#FB5700").s().p("Ah2EpIgfgiIAAieIAAjOIAAihIABgMIAZgVIACAAIBVgCIBcAAQArAAAJACQAHACAIAOQAHAOAGARIALAeIAEANIAAA9IgDAAIgHABIgJABIgHAAQgHABgSAAIgigBQgQgBgEgCIAAgGIAAgPIgBgQQgBgGgCgBIgNgCIgWgBIgPABQgDACgFAAIgKAAIgIAAIgEAAIAAF3QAAAIAJACQAJABANgBIAYgCIAXgCQACAAABgFIAAgLIgCgNIAAgGIAAgDIAAgCIAAAAIABAAIAAgBIAAgCIABgnQAAgYgCgSQgBgTgDgDQgEgDgNABIgZADIgMAAIgFAAQgBgBgBgFIgCgNIAAgNQAAgHABgBIABgHIgBgLIgBgGIAAgFIgBgRIgBgTQAAgJACgCQADgDAVgBQAUgBAcAAIA4gBIAFABIAGABIAHAGIAcAnIABAFQABAAAAAAQAAABAAAAQAAABABAAQAAABAAAAIAABWIgBBUIABAAIAAAHIAAATIgCAXIgBAUQgCAJgCADIgKAQIgRAVIgRAVQgIAIgDABg");
	this.shape_643.setTransform(1281.3375,343.8);

	this.shape_644 = new cjs.Shape();
	this.shape_644.graphics.f("#FB5700").s().p("AAaEsIhEAAIgKAAQgDABgEgBIgLAAIAAgCIgYABIgMABQgHAAgJgCIgLgBIgCABIgGAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBgBAAAAIAAgqIgChkIgDhuIgChGIAAg+IABhXQAAguABgiQABghADgFQAEgDArgBQAsgBA4AAIBjACQAsABADACQABAEACAMIABAZQAAAMgCAEIgDAHIgBAFIABAFIADARIACATQABAIgBACIgiACIhDABIg5ABIgaABIAAAmIAABbIAKAAIAvgBIAsAAQATAAACACIAAAHIgBAPIgBAOIAAAGIgBADQAAABAAAAQgBABABAAQAAABAAABQAAAAAAABQABABAAAEIAAAJQAAAEgCACQgCABABAFIACAJIADAHQAAAAAAABQAAAAAAABQAAAAAAABQAAAAAAABIgFADIgFACIgTAAIgpAAIgqAAIgLAAIAACHIAOAAIBFgBIA/AAQAZAAACABIAAAIIAAAOIgBAOIgBAIIgBAEIAAAEIACAFIAAAJQgBAEgCACQgBABAAAFQAAAFACAEIADAHQAAAAAAABQABAAAAABQAAAAgBABQAAAAAAABIgFADIgFACIgiAAIhGAAg");
	this.shape_644.setTransform(1227.1833,343.7417);

	this.shape_645 = new cjs.Shape();
	this.shape_645.graphics.f("#FB5700").s().p("AhOEpQgEgCgKABIgTABIgMABQgHAAgFgBIgIgCIgDABIgFABQgBAAgBAAQAAgBAAAAQgBgBAAAAQAAgBAAgBIgBgqIgChkIgChuIgChGIgBg+IABhYQAAguABghQABgiACgFQABgBAIABIARgBIAgABIAEABIDhAFIAEADIAKAHIAJAIQAFAFAAACIAAAfIgBBKIAABMIgBAnQAAADgDAFIgHAJIgIAIIgEAEIgEAAIgLACIgMACIgJAAIgTAAIAkB/IAiB9IAOA2IgKADIgCAAIgHgBIgIgBIgHgBIgNgBIgIgCIgGAAIgMADIgUABIgVACIgIAAIhPk1IgKAAIACDCIACBPIAAAfIgFADIgJADIgLABIgDABIgGgCgAgwiiIgBAgIAFAAIAKAAIALAAIAJAAIAOABQAHAAAGACIAKAAIALgCIAIgCQABAAAAgFIAAgNIgBgNIAAgGQAAgBgOAAIgdgBIgdABIgNgCIgFgBg");
	this.shape_645.setTransform(1194.3917,343.6563);

	this.shape_646 = new cjs.Shape();
	this.shape_646.graphics.f("#FB5700").s().p("AhoEqIgegjIgBidIAAjPIABigIAAgNIAOgVIACAAIAvgBIAmAAIAJAUIAABbIAAABIAAAbIAAFXQAAAKAIgBQAHAAAKgEQANgEAMgBQACABAAgFIAAgKIgBgLIgBgHIAAgBIAAAAIgBlAIAAgGIAAhvIAMgMIAuAAQAWAAAGACQANADADAHQADAJAAAGIAGBbIAAAjIAAElIAAAAIAAApIgCA0QgCAXgCAGIgIAKIgKALQgFAEgEABg");
	this.shape_646.setTransform(1163.2375,343.55);

	this.shape_647 = new cjs.Shape();
	this.shape_647.graphics.f("#FB5700").s().p("AAaEpQgFgCgJABIgSABIgMABQgHAAgGgBIgIgCIgDABIgFABQgBAAAAAAQgBgBAAAAQgBgBAAAAQAAgBAAgBIAAgsIgChnIgDhuIgChBQgCg9AChhIhoAAIAAgZIABgFIACgLIABgMQAAgGgCgDQgBgDAAgHIAAgQIABgPIAAgGIBrgBQABgBAIABIAQgBIAZABICigBIABAEIAAAJIAAAKIgBAGQAAADABAHIABAIIAAAIIgCANIgBASIAAASIAAAHIhnAAIgBARIAAAaIABCRIACC0IABBPIAAAfIgEADIgJADIgLABIgDABIgGgCg");
	this.shape_647.setTransform(1132.1375,343.6563);

	this.shape_648 = new cjs.Shape();
	this.shape_648.graphics.f("#FB5700").s().p("AA3ErIgLgDQgEgCgBgBIAAgJQgOgfgbhXIgjhpIAACfIgBBJQgBABgFACIgLADQgGACgEgCQgGgCgJAAIgTACIgMABIgQgCIgKgBIgDAAIgFABQgBAAgBAAQAAAAAAgBQgBAAAAgBQAAAAAAgBIgBgqIgChlIgChtIgChHIgBg+IABhXIABhQQACgiABgEQABgBAIAAIAQAAIAJAAQAdgCArgBIACABIABACIACAFIAAABIADAEIAAAFIBKDtIAAhjIAAgaIAAgvIAAgvQAAgVABgCIACgEIADgGIABgCIABgBQArABAdACIAIAAIARAAQAIAAABABQACAEABAiIACBQIABBXIgCA+IgBBHIgDBtIgBBlIgBAqQAAABgBAAQAAABAAAAQAAABgBAAQAAAAgBAAIgFgBIgEAAIgKABIgQACIgMgBIgSgCQgKAAgFACIgGABIgFgBg");
	this.shape_648.setTransform(1099.05,343.5071);

	this.shape_649 = new cjs.Shape();
	this.shape_649.graphics.f("#FB5700").s().p("AAaEsIhEAAIgKAAQgDABgEgBIgLAAIAAgCIgYABIgMABQgHAAgJgCIgLgBIgCABIgGAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBgBAAAAIAAgqIgChkIgDhuIgChGIAAg+IABhXQAAguABgiQABghADgFQAEgDArgBQAsgBA4AAIBjACQAsABADACQABAEACAMIABAZQAAAMgCAEIgDAHIgBAFIABAFIADARIACATQABAIgBACIgiACIhDABIg5ABIgaABIAAAmIAABbIAKAAIAvgBIAsAAQATAAACACIAAAHIgBAPIgBAOIAAAGIgBADQAAABAAAAQgBABABAAQAAABAAABQAAAAAAABQABABAAAEIAAAJQAAAEgCACQgCABABAFIACAJIADAHQAAAAAAABQAAAAAAABQAAAAAAABQAAAAAAABIgFADIgFACIgTAAIgpAAIgqAAIgLAAIAACHIAOAAIBFgBIA/AAQAZAAACABIAAAIIAAAOIgBAOIgBAIIgBAEIAAAEIACAFIAAAJQgBAEgCACQgBABAAAFQAAAFACAEIADAHQAAAAAAABQABAAAAABQAAAAgBABQAAAAAAABIgFADIgFACIgiAAIhGAAg");
	this.shape_649.setTransform(1066.8333,343.7417);

	this.shape_650 = new cjs.Shape();
	this.shape_650.graphics.f("#FB5700").s().p("AAEEqQgUgBgXAAIgHAAIgMAAIgJAAIgDAAIgFABQgBAAAAAAQgBAAAAgBQgBAAAAgBQAAAAAAgBIgFgqIgNhlIgNhtQgGgygEgVIgHg+IgJhXIgGhPQgCgjABgEQABgBAIAAIARAAIAgABQASABAYAAIABABIACABIABACIADAHIADADIACATIAFApIAEAsIABAHIADAaIAEA3QAGBKAHBKQAIhKAFhKIAFg3IADgaIACgaIAEgoIAEgjIACgQIACgDIAEgHIABgCIACAAIAAgBIA/ACIAMABIAQAAQAJAAABABQABAEgCAjIgHBPIgIBXIgIA+IgJBHIgOBtIgMBlIgFAqQAAABAAAAQAAABgBAAQAAABgBAAQAAAAgBAAIgFgBIgDAAIgJABIgMACQgYAAgTgCg");
	this.shape_650.setTransform(1035.9635,343.5);

	this.shape_651 = new cjs.Shape();
	this.shape_651.graphics.f("#FB5700").s().p("AgkEpIhWAAIglgBIgBgLIgBgcIgBgdIgBgRQAAgIgDgIIgBgJIAAgFIABgCIADAAIASAAIAUgBQAKgBABgCIABg3IABh4IAAh2QgBg0gCgDQgCgCgGABIgQAAIgRACQgIAAgDgCQgCgCAAgJIgBgWIABgYIABgOQACgKABgKQAAgLADgIQACgIAKgBQBhgFBgADIBMABIAHAHIAQAQIAQATQAHAKACAGQABAJABAfIgBBFIAABCIgBAdIACBOIABAnIAAA8IABA3IgBAcIgMARIgUAZQgKAMgFACIgDACIgCADIgFAEQgDACgJABIgxABIhYAAgAAMi8IgDACIgBACIgCACIAAABIADBSIgDB+IAAABIAFChIAagKIADgDIAFgFIAFgHIAEgGQABgFAAgWIgBgwIAAgIIAAibIAAgaIAAgGIAAgiIAAgLQAAgBgFgFIgMgKQgGgGgHgEQgGgEgDgBIgCAAIgBAAg");
	this.shape_651.setTransform(1003.225,343.8779);

	this.shape_652 = new cjs.Shape();
	this.shape_652.graphics.f("#FB5700").s().p("ABSEtQgCgDgHgfIgShNIhvAAIgSBMQgHAdgDADQgFACgIgBIgTgEQgPgFgJAAQgKABgGADIgGACQgBAAAAgBQgBAAAAAAQAAAAgBgBQAAAAAAAAIgDgEIgCgFQAAAAAAgBQgBAAAAAAQgBgBAAAAQgBAAgBAAQAAAAAAAAQAAAAAAAAQgBgBAAAAQAAAAAAgBIAAgFIAAgGIABgGIAAgCIAKg5IAViEIAViCIAKg+IADgKQACgHAEgFQACgFAEgWIAJg1IAJgyIAGgaQADgDAUgBIAtgCQAZgBAUACQAUABADAEQADAIARBUIAnDBIAmDAIAQBUIAAACIgBAGIgDAHQgCADgEADQgDADgGAAIgLACIgGADIgEACIgDADQgEACgKACIgWADQgLAAgEgEgAgLgZIgXBwIBCAAIgYhwIgJgwg");
	this.shape_652.setTransform(967.2625,343.4438);

	this.instance_9 = new lib.cd1("synched",0);
	this.instance_9.setTransform(990,606,1,1,0,0,0,960,540);

	this.instance_10 = new lib.bg("synched",0);
	this.instance_10.setTransform(960,388.9,1,1,0,0,0,960,388.9);

	this.instance_11 = new lib.表格("synched",0);
	this.instance_11.setTransform(990,678.8,1,1,0,0,0,960,555.8);

	this.shape_653 = new cjs.Shape();
	this.shape_653.graphics.f().s("#FFFFFF").ss(5,1,1).p("AP4rGIWNAAIAAQkIxoAAIrSAAIhEAAIAAo0IAAnwgAIHjWIucAAIAAuzIWNAAIAAHDAUdFeIAAO0IrSAAIAAu0EgmEgURIV3AAIAAV2I13AAg");
	this.shape_653.setTransform(1597.775,953.45);

	this.shape_654 = new cjs.Shape();
	this.shape_654.graphics.f("#FFFFFF").s().p("AJLURIAAuzIhEAAIAAozIucAAIAAu0IWNAAIAAHDInxAAIAAHxIAAnxIHxAAIWNAAIAAQkIxoAAIrSAAILSAAIAAOzgEgmEABmIAA13IV3AAIAAV3g");
	this.shape_654.setTransform(1597.775,953.45);

	this.shape_655 = new cjs.Shape();
	this.shape_655.graphics.f("#666666").s().p("AgTAUQgHgIAAgMQAAgMAHgHQAIgHALAAQAMAAAHAHQAIAHAAAMQAAAMgIAIQgHAHgMAAQgLAAgIgHg");
	this.shape_655.setTransform(1106.95,865.975);

	this.shape_656 = new cjs.Shape();
	this.shape_656.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiAAQAcAAAWALQAVAKAOASQAPARAGAVQAGAWgBAWIixAAQADAfAUAPQATAQAeABQAUgBAQgIQAQgIAIgKIAfAZQgPAUgZALQgYALggAAQgiAAgbgNgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_656.setTransform(1066.5891,857.2);

	this.shape_657 = new cjs.Shape();
	this.shape_657.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiAAQAcAAAWALQAVAKAOASQAPARAGAVQAGAWgBAWIixAAQADAfAUAPQATAQAeABQAUgBAQgIQAQgIAIgKIAfAZQgPAUgZALQgYALggAAQgiAAgbgNgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_657.setTransform(984.3891,857.2);

	this.shape_658 = new cjs.Shape();
	this.shape_658.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiAAQAcAAAWALQAVAKAOASQAPARAGAVQAGAWgBAWIixAAQADAfAUAPQATAQAeABQAUgBAQgIQAQgIAIgKIAfAZQgPAUgZALQgYALggAAQgiAAgbgNgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_658.setTransform(929.8891,857.2);

	this.shape_659 = new cjs.Shape();
	this.shape_659.graphics.f("#666666").s().p("AhVCbQgLgCgKgFIAOgoIAJACQAFACAFAAQALAAAIgHQAJgGAGgMIAEgIIAGgMIADgJIhhjWIA0AAIBHCcIBHicIA1AAIh5EIQgKAYgTAMQgRANgXAAQgJAAgKgCg");
	this.shape_659.setTransform(887.2,862.175);

	this.shape_660 = new cjs.Shape();
	this.shape_660.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQANgOASgGQAUgHAUABIBOAAQgBgYgOgMQgPgNgbgBQgVAAgUAGQgTAGgRANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQATAEAQALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgXAAgTgHgAguASQgMAJAAAOQAAANAHAHQAIAIAKADQAMAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_660.setTransform(861.45,857.175);

	this.shape_661 = new cjs.Shape();
	this.shape_661.graphics.f("#666666").s().p("AA9BsIg9iaIg8CaIg2AAIhVjWIA2AAIA9CZIA9iZIAuAAIA9CZIA+iZIA2AAIhWDWg");
	this.shape_661.setTransform(830.35,857.2);

	this.shape_662 = new cjs.Shape();
	this.shape_662.graphics.f("#666666").s().p("Ag/BpQgTgGgLgPQgMgPgBgYQABgZAMgPQANgOASgGQAUgHATABIBPAAQgBgYgOgMQgQgNgZgBQgWAAgUAGQgTAGgRANIgVgiQAMgJAQgHQAPgIATgEQASgDATAAQARAAASAEQATAEARALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgXAAgTgHgAguASQgMAJAAAOQAAANAHAHQAHAIALADQALAEAMAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_662.setTransform(797.45,857.175);

	this.shape_663 = new cjs.Shape();
	this.shape_663.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiAAQAcAAAWALQAVAKAOASQAPARAGAVQAGAWgBAWIixAAQADAfAUAPQATAQAeABQAUgBAQgIQAQgIAIgKIAfAZQgPAUgZALQgYALggAAQgiAAgbgNgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_663.setTransform(755.4391,857.2);

	this.shape_664 = new cjs.Shape();
	this.shape_664.graphics.f("#666666").s().p("AgaBsIhhjWIA0AAIBHCbIBHibIA1AAIhiDWg");
	this.shape_664.setTransform(731.15,857.2);

	this.shape_665 = new cjs.Shape();
	this.shape_665.graphics.f("#666666").s().p("Ag8BsIAAjWIAyABIAAAkQAEgKAJgHQAJgJAOgGQAPgFAUgBIAAAqQgfgBgTAOQgTAOgCAiIAABwg");
	this.shape_665.setTransform(698.95,857.15);

	this.shape_666 = new cjs.Shape();
	this.shape_666.graphics.f("#666666").s().p("AhCCLQgYgOgNgZQgNgZgBgiQABgiAMgYQANgaAYgOQAXgNAhgBQAUABAQAFQAQAGAKAJQAKAJAGAKIAAh5IAyAAIAAEsIgyAAIAAgkQgFAKgKAJQgKAJgQAGQgPAGgWABQgggBgXgNgAgxgMQgTARAAAkQAAAjATATQARASAgABQAegBARgPQARgQADgeIAAgYQgDgcgRgQQgRgPgegBQgfABgSATg");
	this.shape_666.setTransform(675.35,853.125);

	this.shape_667 = new cjs.Shape();
	this.shape_667.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiAAQAcAAAWALQAVAKAOASQAPARAGAVQAGAWgBAWIixAAQADAfAUAPQATAQAeABQAUgBAQgIQAQgIAIgKIAfAZQgPAUgZALQgYALggAAQgiAAgbgNgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_667.setTransform(569.8891,857.2);

	this.shape_668 = new cjs.Shape();
	this.shape_668.graphics.f("#666666").s().p("AA7CXIAAh3QgBgYgHgMQgIgOgMgFQgMgGgOAAQgeAAgQASQgQAQgBAfIAABzIgzAAIAAktIAzAAIAAB7QAFgKAKgJQAJgJAQgHQAPgFAWgBQAVAAAVAIQAUAJAOAVQAOAVABAkIAAB8g");
	this.shape_668.setTransform(542.7,852.9);

	this.shape_669 = new cjs.Shape();
	this.shape_669.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiAAQAcAAAWALQAVAKAOASQAPARAGAVQAGAWgBAWIixAAQADAfAUAPQATAQAeABQAUgBAQgIQAQgIAIgKIAfAZQgPAUgZALQgYALggAAQgiAAgbgNgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_669.setTransform(499.5891,857.2);

	this.shape_670 = new cjs.Shape();
	this.shape_670.graphics.f("#666666").s().p("AgzBjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAbgOAiAAQAhAAAZANQAZAMAPAXIgmAZQgJgOgQgIQgPgHgUAAQggABgSASQgTASAAAfQAAAgATASQASASAgABQAUAAAPgHQAQgIAJgOIAmAZQgPAXgZAMQgZAMghAAQgiAAgbgNg");
	this.shape_670.setTransform(473.975,857.2);

	this.shape_671 = new cjs.Shape();
	this.shape_671.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQANgOASgGQAUgHAUABIBOAAQgBgYgOgMQgPgNgbgBQgUAAgUAGQgVAGgQANIgVgiQAMgJAPgHQAQgIASgEQATgDATAAQARAAASAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgUAJgZAAQgWAAgUgHgAgvASQgLAJAAAOQAAANAIAHQAGAIAMADQAKAEAMAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgNAKg");
	this.shape_671.setTransform(420.55,857.175);

	this.shape_672 = new cjs.Shape();
	this.shape_672.graphics.f("#666666").s().p("Ag9BsIAAjWIAzABIAAAkQAEgKAJgHQAJgJAOgGQAPgFAUgBIAAAqQgfgBgUAOQgSAOgCAiIAABwg");
	this.shape_672.setTransform(400.75,857.15);

	this.shape_673 = new cjs.Shape();
	this.shape_673.graphics.f("#666666").s().p("Ag+BpQgUgGgMgPQgLgPgBgYQAAgZANgPQAMgOAUgGQASgHAUABIBPAAQgBgYgPgMQgPgNgagBQgVAAgTAGQgUAGgRANIgUgiQAKgJARgHQAPgIASgEQATgDATAAQAQAAAUAEQASAEAQALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgTAJgbAAQgWAAgSgHgAgvASQgKAJgBAOQAAANAIAHQAGAIAMADQALAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgZAAgMAKg");
	this.shape_673.setTransform(378.1,857.175);

	this.shape_674 = new cjs.Shape();
	this.shape_674.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiAAQAcAAAWALQAVAKAOASQAPARAGAVQAGAWgBAWIixAAQADAfAUAPQATAQAeABQAUgBAQgIQAQgIAIgKIAfAZQgPAUgZALQgYALggAAQgiAAgbgNgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_674.setTransform(351.8891,857.2);

	this.shape_675 = new cjs.Shape();
	this.shape_675.graphics.f("#666666").s().p("Ag+BpQgUgGgMgPQgLgPgBgYQAAgZANgPQAMgOAUgGQASgHAUABIBPAAQgBgYgPgMQgOgNgagBQgVAAgVAGQgTAGgRANIgUgiQALgJAQgHQAPgIATgEQASgDATAAQARAAATAEQASAEARALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgaAAQgVAAgTgHgAguASQgLAJgBAOQAAANAHAHQAIAIAKADQALAEAMAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgZAAgLAKg");
	this.shape_675.setTransform(268.05,857.175);

	this.shape_676 = new cjs.Shape();
	this.shape_676.graphics.f("#666666").s().p("Ag9BlQgUgIgOgVQgNgVAAglIAAh7IAxAAIAAB2QABAXAHAOQAHANAMAGQAMAGAOAAQAfAAAQgRQAQgRABgfIAAhzIA0AAIAADWIg0AAIAAgkQgEAJgLAKQgJAJgQAGQgPAGgWABQgWAAgUgJg");
	this.shape_676.setTransform(1626.5,805.525);

	this.shape_677 = new cjs.Shape();
	this.shape_677.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAgAAATgTQATgSAAggQAAgfgTgSQgTgSgggBQggABgSASg");
	this.shape_677.setTransform(1598.875,805.3);

	this.shape_678 = new cjs.Shape();
	this.shape_678.graphics.f("#666666").s().p("Ag8BsIAAjWIAyABIAAAkQAEgJAIgJQAKgIAOgGQAPgFAUgBIAAAqQgfgBgTAOQgTAOgCAhIAABxg");
	this.shape_678.setTransform(1566.2,805.25);

	this.shape_679 = new cjs.Shape();
	this.shape_679.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAPQATARAegBQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgMgZgBQgYABgRALQgRAMgHAWIB/AAIAAAAg");
	this.shape_679.setTransform(1543.6891,805.3);

	this.shape_680 = new cjs.Shape();
	this.shape_680.graphics.f("#666666").s().p("AgOCGQgTgKgKgTQgLgTAAgdIAAhaIgYAAIAAgqIAYAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQABAVAHAMQAJAMASACQAJgBAIgCQAJgBAHgEIAPAjQgKAIgNAEQgNADgQAAQgYAAgRgKg");
	this.shape_680.setTransform(1432.45,802.15);

	this.shape_681 = new cjs.Shape();
	this.shape_681.graphics.f("#666666").s().p("AgWAxIgBAAIgCgBIgBgBIAAgDIACgCQAJgJAEgJQAFgKABgJQgKgCgGgGQgFgHAAgLQAAgMAHgIQAHgHAMAAQAMAAAIAHQAHAIAAANQAAALgDAMQgEANgLAMQgKALgVAKg");
	this.shape_681.setTransform(1366.0625,816.25);

	this.shape_682 = new cjs.Shape();
	this.shape_682.graphics.f("#666666").s().p("Ag9BlQgUgIgNgVQgOgVAAglIAAh7IAxAAIAAB2QAAAXAIAOQAHANAMAGQAMAGAOAAQAfAAAQgRQAQgRACgfIAAhzIAyAAIAADWIgyAAIAAgkQgFAJgLAKQgJAJgQAGQgPAGgWABQgWAAgUgJg");
	this.shape_682.setTransform(1319.1,805.525);

	this.shape_683 = new cjs.Shape();
	this.shape_683.graphics.f("#666666").s().p("Ag2CbIAAitIgYAAIAAgpIAYAAIAAgKQABgdALgSQAJgTATgKQARgJAXAAQARAAANAEQANAEAKAHIgQAkIgMgGQgHgCgJgBQgVAAgJALQgIALAAAVIAAAKIA/AAIgBApIg+AAIAACtg");
	this.shape_683.setTransform(1298.6,800.55);

	this.shape_684 = new cjs.Shape();
	this.shape_684.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAPQATARAegBQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgMgZgBQgYABgRALQgRAMgHAWIB/AAIAAAAg");
	this.shape_684.setTransform(1236.2391,805.3);

	this.shape_685 = new cjs.Shape();
	this.shape_685.graphics.f("#666666").s().p("AA7CWIAAh2QgBgYgHgMQgIgNgLgGQgMgGgPAAQgeAAgQASQgQAQgBAgIAABxIgzAAIAAkrIAzAAIAAB6QAFgKAJgJQAKgKAQgFQAPgHAWAAQAWAAAUAJQAUAIAOAVQAOAVABAkIAAB7g");
	this.shape_685.setTransform(1209.05,801);

	this.shape_686 = new cjs.Shape();
	this.shape_686.graphics.f("#666666").s().p("AgPCGQgSgKgLgTQgKgTAAgdIAAhaIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAIAMQAJAMASACQAKgBAHgCQAIgBAIgEIAQAjQgLAIgNAEQgNADgQAAQgYAAgSgKg");
	this.shape_686.setTransform(1186.15,802.15);

	this.shape_687 = new cjs.Shape();
	this.shape_687.graphics.f("#666666").s().p("AgsCYQgRgEgNgGQgMgGgHgGIAXggQAJAHAPAFQAPAGAWAAQALAAANgCQANgDAMgIQAMgHAHgPQAHgNAAgXIAAgRQgEAKgLAJQgKAJgQAFQgQAGgUABQghgBgYgOQgXgOgNgZQgMgYAAgiQAAgiANgZQANgZAXgOQAYgOAgAAQAWAAAQAHQAPAFAKAKQAKAJAEAJIAAgkIAzAAIAADAQAAAhgKAWQgKAWgSAOQgRAOgWAFQgWAHgXAAQgWgBgRgEgAgyhiQgSATAAAjQAAAjATASQASATAfAAQAcAAASgOQASgOACgfIAAgZQgCgfgSgPQgSgPgcAAQggAAgSATg");
	this.shape_687.setTransform(1043.225,809.8);

	this.shape_688 = new cjs.Shape();
	this.shape_688.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAgAAATgTQATgSAAggQAAgfgTgSQgTgSgggBQggABgSASg");
	this.shape_688.setTransform(938.725,805.3);

	this.shape_689 = new cjs.Shape();
	this.shape_689.graphics.f("#666666").s().p("AgtDNIgGgBIAAgnQAOAAALgDQAKgDAHgIQAGgIAAgQIAAgnIAAgzIAAg3IAAgzIAAgmIAyAAIAADlQAAAWgJATQgJASgTAMQgTALgfABIgFAAgAAAiXQgIgIAAgOQAAgOAIgIQAIgIANgBQAOABAJAIQAHAIABAOQgBAOgHAIQgJAIgOAAQgNAAgIgIg");
	this.shape_689.setTransform(917.3,805.375);

	this.shape_690 = new cjs.Shape();
	this.shape_690.graphics.f("#666666").s().p("AhVCbQgKgCgKgFIANgoIAJACQAFACAFAAQAKAAAJgHQAJgGAGgMIAEgIIAFgMIAEgJIhhjWIA0AAIBHCcIBHicIA1AAIh5EIQgKAYgTAMQgRANgXAAQgJAAgKgCg");
	this.shape_690.setTransform(837.35,810.275);

	this.shape_691 = new cjs.Shape();
	this.shape_691.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAgAAATgTQATgSAAggQAAgfgTgSQgTgSgggBQggABgSASg");
	this.shape_691.setTransform(812.275,805.3);

	this.shape_692 = new cjs.Shape();
	this.shape_692.graphics.f("#666666").s().p("AgtDNIgGgBIAAgnQAOAAALgDQAKgDAHgIQAGgIAAgQIAAgnIAAgzIAAg3IAAgzIAAgmIAyAAIAADlQAAAWgJATQgJASgTAMQgTALgfABIgFAAgAAAiXQgIgIAAgOQAAgOAIgIQAIgIANgBQAOABAJAIQAHAIABAOQgBAOgHAIQgJAIgOAAQgNAAgIgIg");
	this.shape_692.setTransform(790.85,805.375);

	this.shape_693 = new cjs.Shape();
	this.shape_693.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAPQATARAegBQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgMgZgBQgYABgRALQgRAMgHAWIB/AAIAAAAg");
	this.shape_693.setTransform(746.5391,805.3);

	this.shape_694 = new cjs.Shape();
	this.shape_694.graphics.f("#666666").s().p("AgOCGQgTgKgKgTQgLgTAAgdIAAhaIgYAAIAAgqIAYAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAIAMQAIAMATACQAJgBAJgCQAIgBAHgEIAPAjQgKAIgNAEQgNADgQAAQgYAAgRgKg");
	this.shape_694.setTransform(684.1,802.15);

	this.shape_695 = new cjs.Shape();
	this.shape_695.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_695.setTransform(668.675,800.475);

	this.shape_696 = new cjs.Shape();
	this.shape_696.graphics.f("#666666").s().p("AA7CWIAAh2QgBgYgHgMQgHgNgMgGQgMgGgOAAQgfAAgQASQgQAQgBAgIAABxIgzAAIAAkrIAzAAIAAB6QAFgKAJgJQAKgKAQgFQAPgHAWAAQAVAAAVAJQAUAIAOAVQAOAVAAAkIAAB7g");
	this.shape_696.setTransform(609.55,801);

	this.shape_697 = new cjs.Shape();
	this.shape_697.graphics.f("#666666").s().p("AgsCYQgRgEgNgGQgMgGgHgGIAXggQAJAHAPAFQAPAGAWAAQALAAANgCQANgDAMgIQAMgHAHgPQAHgNAAgXIAAgRQgEAKgLAJQgKAJgQAFQgQAGgUABQghgBgYgOQgXgOgNgZQgMgYAAgiQAAgiANgZQANgZAXgOQAYgOAgAAQAWAAAQAHQAPAFAKAKQAKAJAEAJIAAgkIAzAAIAADAQAAAhgKAWQgKAWgSAOQgRAOgWAFQgWAHgXAAQgWgBgRgEgAgyhiQgSATAAAjQAAAjATASQASATAfAAQAcAAASgOQASgOACgfIAAgZQgCgfgSgPQgSgPgcAAQggAAgSATg");
	this.shape_697.setTransform(581.125,809.8);

	this.shape_698 = new cjs.Shape();
	this.shape_698.graphics.f("#666666").s().p("Ag9BlQgUgIgOgVQgNgVAAglIAAh7IAxAAIAAB2QAAAXAIAOQAIANALAGQAMAGAOAAQAfAAAQgRQAQgRACgfIAAhzIAyAAIAADWIgyAAIAAgkQgFAJgKAKQgKAJgQAGQgQAGgVABQgVAAgVgJg");
	this.shape_698.setTransform(553.55,805.525);

	this.shape_699 = new cjs.Shape();
	this.shape_699.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAgAAATgTQATgSAAggQAAgfgTgSQgTgSgggBQggABgSASg");
	this.shape_699.setTransform(525.925,805.3);

	this.shape_700 = new cjs.Shape();
	this.shape_700.graphics.f("#666666").s().p("AA7CWIAAh2QgBgYgHgMQgIgNgMgGQgMgGgOAAQgeAAgQASQgQAQgBAgIAABxIgzAAIAAkrIAzAAIAAB6QAEgKALgJQAJgKAQgFQAQgHAVAAQAVAAAVAJQAUAIAOAVQAOAVABAkIAAB7g");
	this.shape_700.setTransform(498.25,801);

	this.shape_701 = new cjs.Shape();
	this.shape_701.graphics.f("#666666").s().p("AgPCGQgSgKgLgTQgKgTAAgdIAAhaIgZAAIAAgqIAZAAIAAhEIAzAAIAABEIA/AAIAAAqIg/AAIAABYQgBAVAIAMQAIAMAUACQAIgBAJgCQAHgBAIgEIAPAjQgKAIgNAEQgNADgQAAQgYAAgSgKg");
	this.shape_701.setTransform(475.35,802.15);

	this.shape_702 = new cjs.Shape();
	this.shape_702.graphics.f("#666666").s().p("ABpCWIglhUIiGAAIgmBUIgzAAICCkrIAzAAICCErgAAyAYIgyhyIgxByIBjAAg");
	this.shape_702.setTransform(437.9,801);

	this.shape_703 = new cjs.Shape();
	this.shape_703.graphics.f("#666666").s().p("AgTAUQgHgIAAgMQAAgMAHgHQAIgHALAAQAMAAAIAHQAHAHAAAMQAAAMgHAIQgIAHgMAAQgLAAgIgHg");
	this.shape_703.setTransform(415.65,814.075);

	this.shape_704 = new cjs.Shape();
	this.shape_704.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAPQATARAegBQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgMgZgBQgYABgRALQgRAMgHAWIB/AAIAAAAg");
	this.shape_704.setTransform(396.5891,805.3);

	this.shape_705 = new cjs.Shape();
	this.shape_705.graphics.f("#666666").s().p("AgYCWIAAkrIAxAAIAAErg");
	this.shape_705.setTransform(378.175,801);

	this.shape_706 = new cjs.Shape();
	this.shape_706.graphics.f("#666666").s().p("Ah0CZIAAksIAyAAIAAAkQAFgKAKgJQAKgJAPgGQAQgGAWgBQAgABAYANQAXAOANAZQANAZAAAiQAAAigMAYQgNAagXAOQgYANghABQgUgBgQgFQgQgGgKgJQgLgJgFgKIAAB5gAgthiQgSAPgDAgIAAAYQADAeASAPQASAPAbAAQAggBASgTQATgSAAgjQAAgjgSgTQgSgSghgBQgbAAgSAPg");
	this.shape_706.setTransform(358.975,809.375);

	this.shape_707 = new cjs.Shape();
	this.shape_707.graphics.f("#666666").s().p("ACPBuIAAh2QAAgXgHgOQgIgNgMgGQgMgGgOAAQgiABgPATQgQATABAgIAABtIgyAAIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgfABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAWgBQARAAAQAFQAQAFANALQANAMAHATQAFgMALgMQALgMARgHQARgIAYgBQAWAAAVAJQAUAIAOAVQANAVABAlIAAB7g");
	this.shape_707.setTransform(322.175,805.075);

	this.shape_708 = new cjs.Shape();
	this.shape_708.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAPQATARAegBQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgMgZgBQgYABgRALQgRAMgHAWIB/AAIAAAAg");
	this.shape_708.setTransform(286.4891,805.3);

	this.shape_709 = new cjs.Shape();
	this.shape_709.graphics.f("#666666").s().p("AgOCGQgTgKgLgTQgJgTgBgdIAAhaIgZAAIAAgqIAZAAIAAhEIAzAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAHAMQAIAMAUACQAIgBAJgCQAHgBAIgEIAPAjQgKAIgNAEQgNADgQAAQgYAAgRgKg");
	this.shape_709.setTransform(265.3,802.15);

	this.shape_710 = new cjs.Shape();
	this.shape_710.graphics.f("#666666").s().p("Ag5BjQgagPgPgZQgOgZgBgiQABghAOgZQAPgZAagOQAagOAigBQAcAAAWAKQAVALAOARQAPASAGAVQAGAWgBAWIixAAQADAfAUAQQATAQAeAAQAUgBAQgHQAQgJAIgKIAfAZQgPAUgZAMQgYALgggBQgiABgbgOgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_710.setTransform(1650.7391,753.4);

	this.shape_711 = new cjs.Shape();
	this.shape_711.graphics.f("#666666").s().p("AA7CXIAAh3QAAgYgIgMQgHgOgNgFQgLgGgPAAQgeABgQARQgQAQgBAgIAAByIgyAAIAAktIAyAAIAAB7QAEgJAKgKQAKgKAQgFQAPgHAWAAQAWAAAUAIQAVAJANAVQAOAVAAAkIAAB8g");
	this.shape_711.setTransform(1623.55,749.1);

	this.shape_712 = new cjs.Shape();
	this.shape_712.graphics.f("#666666").s().p("AgOCHQgTgLgLgTQgJgUgBgcIAAhaIgYAAIAAgqIAYAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQABAVAHAMQAJANASABQAKAAAIgCQAHgCAIgFIAPAkQgKAHgNAEQgNAEgQAAQgYAAgRgJg");
	this.shape_712.setTransform(1600.65,750.25);

	this.shape_713 = new cjs.Shape();
	this.shape_713.graphics.f("#666666").s().p("AhCCLQgYgOgNgZQgNgZgBgiQABgiAMgYQANgaAYgOQAXgNAhgBQAUABAQAFQAQAGAKAJQAKAJAGAKIAAh5IAyAAIAAEsIgyAAIAAgkQgFAKgKAJQgKAJgQAGQgPAGgWABQgggBgXgNgAgxgMQgTARAAAkQAAAjATATQARASAgABQAegBARgPQARgQADgeIAAgYQgDgcgRgQQgRgPgegBQgfABgSATg");
	this.shape_713.setTransform(1528.9,749.325);

	this.shape_714 = new cjs.Shape();
	this.shape_714.graphics.f("#666666").s().p("Ag8BsIAAjWIAyAAIAAAkQAEgIAIgJQAKgIAOgFQAPgGAVgBIAAAqQggAAgTANQgTAOgCAhIAABxg");
	this.shape_714.setTransform(1508.6,753.35);

	this.shape_715 = new cjs.Shape();
	this.shape_715.graphics.f("#666666").s().p("Ag/BpQgTgGgLgPQgMgPgBgYQAAgZANgPQANgOASgGQATgHAUABIBPAAQgBgYgOgMQgQgNgZgBQgWAAgUAGQgTAGgRANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQAQAAATAEQATAEARALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgUAJgbAAQgWAAgTgHgAguASQgMAJAAAOQAAANAHAHQAIAIAKADQALAEAMAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgZAAgLAKg");
	this.shape_715.setTransform(1485.95,753.375);

	this.shape_716 = new cjs.Shape();
	this.shape_716.graphics.f("#666666").s().p("Ag9BlQgUgIgNgVQgOgVgBglIAAh7IAyAAIAAB2QAAAXAIAOQAIANALAGQANAGAOAAQAeAAAQgRQAQgRABgfIAAhzIA0AAIAADWIg0AAIAAgkQgEAJgLAKQgJAJgQAGQgQAGgVABQgWAAgUgJg");
	this.shape_716.setTransform(1459.45,753.625);

	this.shape_717 = new cjs.Shape();
	this.shape_717.graphics.f("#666666").s().p("AgsCZQgRgFgNgGQgMgGgHgGIAXggQAJAGAPAGQAPAGAWABQALgBANgDQANgCAMgIQAMgHAHgOQAHgPAAgVIAAgSQgEAKgLAJQgKAJgQAFQgQAGgUAAQghAAgYgNQgXgPgNgZQgMgYAAgiQAAgiANgZQANgZAXgOQAYgOAgAAQAWAAAQAHQAPAFAKAKQAKAJAEAKIAAgkIAzAAIAAC/QAAAggKAWQgKAXgSANQgRAPgWAFQgWAHgXAAQgWgBgRgDgAgyhiQgSATAAAjQAAAjATASQASATAfABQAcgBASgPQASgOACgfIAAgYQgCgfgSgPQgSgPgcAAQggABgSASg");
	this.shape_717.setTransform(1431.025,757.9);

	this.shape_718 = new cjs.Shape();
	this.shape_718.graphics.f("#666666").s().p("AgPCHQgSgLgLgTQgKgUAAgcIAAhaIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIBAAAIAAAqIhAAAIAABYQAAAVAIAMQAJANATABQAIAAAIgCQAIgCAIgFIAQAkQgLAHgNAEQgNAEgQAAQgYAAgSgJg");
	this.shape_718.setTransform(1385.15,750.25);

	this.shape_719 = new cjs.Shape();
	this.shape_719.graphics.f("#666666").s().p("Ag+BpQgUgGgMgPQgLgPgBgYQAAgZANgPQAMgOAUgGQASgHAUABIBPAAQgBgYgPgMQgOgNgagBQgVAAgVAGQgTAGgRANIgUgiQALgJAQgHQAPgIATgEQASgDATAAQAQAAAUAEQATAEAQALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgUAJgaAAQgVAAgTgHgAguASQgLAJgBAOQAAANAHAHQAIAIAKADQALAEAMAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgZAAgLAKg");
	this.shape_719.setTransform(1362,753.375);

	this.shape_720 = new cjs.Shape();
	this.shape_720.graphics.f("#666666").s().p("AA7CXIAAh3QgBgYgHgMQgHgOgMgFQgNgGgOAAQgeABgQARQgQAQgBAgIAAByIgzAAIAAktIAzAAIAAB7QAFgJAJgKQAKgKAQgFQAPgHAWAAQAWAAAUAIQAUAJAOAVQAOAVAAAkIAAB8g");
	this.shape_720.setTransform(1335.5,749.1);

	this.shape_721 = new cjs.Shape();
	this.shape_721.graphics.f("#666666").s().p("AgPCHQgSgLgKgTQgLgUAAgcIAAhaIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIBAAAIAAAqIhAAAIAABYQAAAVAIAMQAIANATABQAKAAAHgCQAJgCAHgFIAQAkQgLAHgNAEQgNAEgQAAQgYAAgSgJg");
	this.shape_721.setTransform(1312.6,750.25);

	this.shape_722 = new cjs.Shape();
	this.shape_722.graphics.f("#666666").s().p("Ag9BjQgagPgPgZQgOgZgBgiQABghAOgZQAPgZAagOQAagOAjgBQAjABAbAOQAaAOAPAZQAOAZABAhQgBAigOAZQgPAZgaAPQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAgAAATgTQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_722.setTransform(1238.225,753.4);

	this.shape_723 = new cjs.Shape();
	this.shape_723.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_723.setTransform(1218.875,748.575);

	this.shape_724 = new cjs.Shape();
	this.shape_724.graphics.f("#666666").s().p("Ag5BjQgagPgPgZQgOgZgBgiQABghAOgZQAPgZAagOQAagOAigBQAcAAAWAKQAVALAOARQAPASAGAVQAGAWgBAWIixAAQADAfAUAQQATAQAeAAQAUgBAQgHQAQgJAIgKIAfAZQgPAUgZAMQgYALgggBQgiABgbgOgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_724.setTransform(1166.1891,753.4);

	this.shape_725 = new cjs.Shape();
	this.shape_725.graphics.f("#666666").s().p("Ag9BjQgagPgPgZQgOgZgBgiQABghAOgZQAPgZAagOQAagOAjgBQAjABAbAOQAaAOAPAZQAOAZABAhQgBAigOAZQgPAZgaAPQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAgAAATgTQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_725.setTransform(1111.375,753.4);

	this.shape_726 = new cjs.Shape();
	this.shape_726.graphics.f("#666666").s().p("AgOCHQgTgLgLgTQgJgUgBgcIAAhaIgZAAIAAgqIAZAAIAAhEIAzAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAHAMQAIANAUABQAIAAAJgCQAHgCAIgFIAPAkQgKAHgNAEQgNAEgQAAQgYAAgRgJg");
	this.shape_726.setTransform(1089.7,750.25);

	this.shape_727 = new cjs.Shape();
	this.shape_727.graphics.f("#666666").s().p("Ag/BpQgTgGgLgPQgMgPgBgYQAAgZANgPQANgOASgGQAUgHAUABIBOAAQgBgYgOgMQgPgNgagBQgWAAgUAGQgUAGgQANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQATAEAQALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgWAAgUgHgAguASQgMAJAAAOQAAANAHAHQAIAIAKADQAMAEALAAQANAAAOgEQANgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_727.setTransform(1018.05,753.375);

	this.shape_728 = new cjs.Shape();
	this.shape_728.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_728.setTransform(969.566,753.42);

	this.shape_729 = new cjs.Shape();
	this.shape_729.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_729.setTransform(952.675,748.575);

	this.shape_730 = new cjs.Shape();
	this.shape_730.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_730.setTransform(911.516,753.42);

	this.shape_731 = new cjs.Shape();
	this.shape_731.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_731.setTransform(894.625,748.575);

	this.shape_732 = new cjs.Shape();
	this.shape_732.graphics.f("#666666").s().p("AA7CXIAAh3QgBgYgHgMQgIgOgMgFQgMgGgOAAQgeABgQARQgQAQgBAgIAAByIgyAAIAAktIAyAAIAAB7QAEgJALgKQAJgKAQgFQAQgHAVAAQAVAAAVAIQAVAJANAVQAOAVABAkIAAB8g");
	this.shape_732.setTransform(875.45,749.1);

	this.shape_733 = new cjs.Shape();
	this.shape_733.graphics.f("#666666").s().p("AgZCXIAAj/IhiAAIAAguID3AAIAAAuIhjAAIAAD/g");
	this.shape_733.setTransform(847.15,749.1);

	this.shape_734 = new cjs.Shape();
	this.shape_734.graphics.f("#666666").s().p("AgTAUQgHgIAAgMQAAgMAHgHQAHgHAMAAQAMAAAHAHQAIAHAAAMQAAAMgIAIQgHAHgMAAQgMAAgHgHg");
	this.shape_734.setTransform(804.1,762.175);

	this.shape_735 = new cjs.Shape();
	this.shape_735.graphics.f("#666666").s().p("Ag5BjQgagPgPgZQgOgZgBgiQABghAOgZQAPgZAagOQAagOAigBQAcAAAWAKQAVALAOARQAPASAGAVQAGAWgBAWIixAAQADAfAUAQQATAQAeAAQAUgBAQgHQAQgJAIgKIAfAZQgPAUgZAMQgYALgggBQgiABgbgOgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_735.setTransform(785.0391,753.4);

	this.shape_736 = new cjs.Shape();
	this.shape_736.graphics.f("#666666").s().p("AgYCXIAAktIAxAAIAAEtg");
	this.shape_736.setTransform(766.625,749.1);

	this.shape_737 = new cjs.Shape();
	this.shape_737.graphics.f("#666666").s().p("Ah0CZIAAksIAyAAIAAAkQAFgKAKgJQAKgJAPgGQAQgGAWgBQAgABAYANQAXAOANAZQANAZAAAiQAAAigMAYQgNAagXAOQgYANghABQgUgBgQgFQgQgGgKgJQgLgJgFgKIAAB5gAgthiQgSAPgDAgIAAAYQADAeASAPQASAPAbAAQAggBASgTQATgSAAgjQAAgjgSgTQgSgSghgBQgbAAgSAPg");
	this.shape_737.setTransform(747.425,757.475);

	this.shape_738 = new cjs.Shape();
	this.shape_738.graphics.f("#666666").s().p("ACPBuIAAh2QAAgXgHgOQgIgNgMgGQgMgGgOAAQgiABgPATQgQATABAgIAABtIgyAAIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgfABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAWgBQARAAAQAFQAQAFANALQANAMAHATQAFgMALgMQALgMARgHQARgIAYgBQAWAAAVAJQAUAIAOAVQANAVABAlIAAB7g");
	this.shape_738.setTransform(710.625,753.175);

	this.shape_739 = new cjs.Shape();
	this.shape_739.graphics.f("#666666").s().p("Ag5BjQgagPgPgZQgOgZgBgiQABghAOgZQAPgZAagOQAagOAigBQAcAAAWAKQAVALAOARQAPASAGAVQAGAWgBAWIixAAQADAfAUAQQATAQAeAAQAUgBAQgHQAQgJAIgKIAfAZQgPAUgZAMQgYALgggBQgiABgbgOgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_739.setTransform(674.9391,753.4);

	this.shape_740 = new cjs.Shape();
	this.shape_740.graphics.f("#666666").s().p("AgOCHQgTgLgLgTQgJgUgBgcIAAhaIgYAAIAAgqIAYAAIAAhEIAzAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAHAMQAIANAUABQAJAAAIgCQAHgCAIgFIAPAkQgKAHgNAEQgNAEgQAAQgYAAgRgJg");
	this.shape_740.setTransform(653.75,750.25);

	this.shape_741 = new cjs.Shape();
	this.shape_741.graphics.f("#666666").s().p("AA7CXIAAh3QAAgYgIgMQgHgOgNgFQgLgGgOAAQgfABgQARQgQAQgBAgIAAByIgyAAIAAktIAyAAIAAB7QAEgJAKgKQAKgKAQgFQAPgHAWAAQAWAAAUAIQAVAJANAVQAOAVAAAkIAAB8g");
	this.shape_741.setTransform(607,749.1);

	this.shape_742 = new cjs.Shape();
	this.shape_742.graphics.f("#666666").s().p("Ag9BjQgagPgPgZQgOgZgBgiQABghAOgZQAPgZAagOQAagOAjgBQAjABAbAOQAaAOAPAZQAOAZABAhQgBAigOAZQgPAZgaAPQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASATAgAAQAgAAATgTQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_742.setTransform(579.375,753.4);

	this.shape_743 = new cjs.Shape();
	this.shape_743.graphics.f("#666666").s().p("Ah0CZIAAksIAyAAIAAAkQAFgKAKgJQAKgJAPgGQAQgGAWgBQAgABAYANQAXAOANAZQANAZAAAiQAAAigMAYQgNAagXAOQgYANghABQgUgBgQgFQgQgGgKgJQgLgJgFgKIAAB5gAgthiQgSAPgDAgIAAAYQADAeASAPQASAPAbAAQAggBASgTQATgSAAgjQAAgjgSgTQgSgSghgBQgbAAgSAPg");
	this.shape_743.setTransform(551.625,757.475);

	this.shape_744 = new cjs.Shape();
	this.shape_744.graphics.f("#666666").s().p("AgYCXIAAktIAxAAIAAEtg");
	this.shape_744.setTransform(531.675,749.1);

	this.shape_745 = new cjs.Shape();
	this.shape_745.graphics.f("#666666").s().p("AhCCLQgYgOgNgZQgNgZgBgiQABgiAMgYQANgaAYgOQAXgNAhgBQAVABAPAFQAQAGAKAJQAKAJAGAKIAAh5IAyAAIAAEsIgyAAIAAgkQgFAKgKAJQgJAJgRAGQgPAGgWABQgggBgXgNgAgxgMQgTARAAAkQAAAjATATQARASAgABQAegBARgPQARgQADgeIAAgYQgDgcgRgQQgRgPgegBQgfABgSATg");
	this.shape_745.setTransform(412.55,749.325);

	this.shape_746 = new cjs.Shape();
	this.shape_746.graphics.f("#666666").s().p("Ag5BjQgagPgPgZQgOgZgBgiQABghAOgZQAPgZAagOQAagOAigBQAcAAAWAKQAVALAOARQAPASAGAVQAGAWgBAWIixAAQADAfAUAQQATAQAeAAQAUgBAQgHQAQgJAIgKIAfAZQgPAUgZAMQgYALgggBQgiABgbgOgABCgXQgFgTgQgNQgQgNgZAAQgYAAgRAMQgRAMgHAVIB/AAIAAAAg");
	this.shape_746.setTransform(385.8391,753.4);

	this.shape_747 = new cjs.Shape();
	this.shape_747.graphics.f("#666666").s().p("Ag9BsIAAjWIAzAAIAAAkQAFgIAHgJQAKgIAOgFQAPgGAVgBIAAAqQggAAgUANQgSAOgCAhIAABxg");
	this.shape_747.setTransform(365.35,753.35);

	this.shape_748 = new cjs.Shape();
	this.shape_748.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_748.setTransform(350.875,748.575);

	this.shape_749 = new cjs.Shape();
	this.shape_749.graphics.f("#666666").s().p("Ah0CZIAAksIAyAAIAAAkQAFgKAKgJQAKgJAPgGQAQgGAWgBQAgABAYANQAXAOANAZQANAZAAAiQAAAigMAYQgNAagXAOQgYANghABQgUgBgQgFQgQgGgKgJQgLgJgFgKIAAB5gAgthiQgSAPgDAgIAAAYQADAeASAPQASAPAbAAQAggBASgTQATgSAAgjQAAgjgSgTQgSgSghgBQgbAAgSAPg");
	this.shape_749.setTransform(331.625,757.475);

	this.shape_750 = new cjs.Shape();
	this.shape_750.graphics.f("#666666").s().p("AgwBqQgagHgagOIASgmQAUALAWAHQAWAGAVABQARAAAMgFQAMgFACgLQABgKgMgGQgLgGgQgEIgggIQgTgFgSgJQgRgJgKgPQgKgPACgWQADgTALgMQAMgNASgFQASgFAWAAQAUgBARACQASACAQAFQAQAFATAKIgOAoQgTgLgUgHQgUgHgVAAQgSAAgLAFQgMAGgBAKQgBAKALAGQAKAGAQAEIAeAHQAVAGASAJQASAIALAPQAKAPgCAXQgDAVgNANQgNAMgUAGQgUAFgYAAQgcAAgbgHg");
	this.shape_750.setTransform(305.166,753.42);

	this.shape_751 = new cjs.Shape();
	this.shape_751.graphics.f("#666666").s().p("AA7BuIAAh2QAAgXgIgOQgHgNgMgGQgMgGgOAAQgeABgQAQQgQARgCAfIAABzIgyAAIgBjWIAzAAIAAAkQAFgJAKgKQAKgJAPgGQAQgGAVgBQAWAAAUAJQAVAIANAVQAOAVABAlIAAB7g");
	this.shape_751.setTransform(279.925,753.175);

	this.shape_752 = new cjs.Shape();
	this.shape_752.graphics.f("#666666").s().p("AgYCXIAAktIAxAAIAAEtg");
	this.shape_752.setTransform(260.725,749.1);

	this.shape_753 = new cjs.Shape();
	this.shape_753.graphics.f("#FF6666").s().p("AhGEpQgFgCgKABIgSABIgNABQgHAAgIgCIgLgBIgDABIgFAAQgBAAAAAAQgBAAAAAAQAAgBgBAAQAAgBAAgBIgBgqIgBhkIgDhuIgChGIgBg+IABhYQAAguACghQABgjACgEQAAAAAAAAQAAAAABAAQAAAAABAAQABgBAAAAIAJAAIATAAQAOAAASABQASACAYAAIABAAIACABIAAACIADAHIACADQABACAAASIAAAoIAAAsIAAAHIAAAAIAAAaIAAABIAAAcIBKi2IAHABIAQACIARACIAJABQACABAFAAIAIgCQAIgCAFAAIAKACIAOADIAMADIAGABIAKADIgPAhIgnBSIgzBqIAaBaIAhB2IAcBoIAMArIgKADIgDAAIgGgBIgJgBIgHgBIgMgBIgJgCIgGAAIgLACIgVACIgUACIgJAAIgzjKIgYAvIAABqIgBAsIgGAEIgLADIgFABIgFgCg");
	this.shape_753.setTransform(993.925,670.2009);

	this.shape_754 = new cjs.Shape();
	this.shape_754.graphics.f("#FF6666").s().p("AhrEpIgegiIgBidIAAjPIABigIAAgNIAZgVIADAAIALgBIBNAAIBMAAQAhAAAIABQAHACAHAEQAGAEAGAFIAIAIIADADIAGBaIAAAjIgBEmIABAAIgBAoIgCA1QgBAYgCAFIgIAKIgKALQgGAEgDAAgAgbi4IAAFyQAAAKAKAAQAJgBALgEQAOgFALAAQADAAAAgEIAAgKIgBgLIgBgHIAAgBIABgBIgBAAIgBk/IgBgPQgBgGgBgBQgVgEgPAAQgQAAAAAJg");
	this.shape_754.setTransform(962.6125,669.5625);

	this.shape_755 = new cjs.Shape();
	this.shape_755.graphics.f("#FF6666").s().p("AhrEpIgegiIgBidIAAjPIABigIAAgNIAZgVIADAAIALgBIBNAAIBMAAQAhAAAIABQAHACAHAEQAGAEAGAFIAIAIIADADIAGBaIAAAjIgBEmIABAAIgBAoIgCA1QgBAYgCAFIgIAKIgKALQgGAEgDAAgAgbi4IAAFyQAAAKAKAAQAJgBALgEQAOgFALAAQADAAAAgEIAAgKIgBgLIgBgHIAAgBIABgBIgBAAIgBk/IgBgPQgBgGgBgBQgVgEgPAAQgQAAAAAJg");
	this.shape_755.setTransform(933.5625,669.5625);

	this.shape_756 = new cjs.Shape();
	this.shape_756.graphics.f("#FF6666").s().p("AhOEpQgEgCgKABIgTABIgMABQgHAAgFgBIgIgCIgDABIgFABQgBAAgBAAQAAgBAAAAQgBgBAAAAQAAgBAAgBIgBgqIgChkIgChuIgChGIgBg+IABhYQAAguABghQABgiACgFQABgBAIABIARgBIAgABIAEABIDhAFIAEADIAKAHIAJAIQAFAFAAACIAAAfIgBBKIAABMIgBAnQAAADgDAFIgHAJIgIAIIgEAEIgEAAIgLACIgMACIgJAAIgTAAIAkB/IAiB9IAOA2IgKADIgCAAIgHgBIgIgBIgHgBIgNgBIgIgCIgGAAIgMADIgUABIgVACIgIAAIhPk1IgKAAIACDCIACBPIAAAfIgFADIgJADIgLABIgDABIgGgCgAgwiiIgBAgIAFAAIAKAAIALAAIAJAAIAOABQAHAAAGACIAKAAIALgCIAIgCQABAAAAgFIAAgNIgBgNIAAgGQAAgBgOAAIgdgBIgdABIgNgCIgFgBg");
	this.shape_756.setTransform(902.0917,669.9563);

	this.instance_12 = new lib.OrangeWhiteGradientCreativePortfolioPresentation3();
	this.instance_12.setTransform(112,-72,0.9024,0.8963);

	this.instance_13 = new lib.OrangeWhiteGradientCreativePortfolioPresentation();

	this.shape_757 = new cjs.Shape();
	this.shape_757.graphics.f("#666666").s().p("AgTAUQgHgIAAgMQAAgMAHgHQAHgHAMAAQAMAAAIAHQAGAHABAMQgBAMgGAIQgIAHgMAAQgMAAgHgHg");
	this.shape_757.setTransform(1018.7,744.425);

	this.shape_758 = new cjs.Shape();
	this.shape_758.graphics.f("#666666").s().p("AhDCLQgXgOgNgZQgNgZAAgiQAAgiAMgYQANgaAXgOQAYgNAhgBQAUABAQAFQAQAGAKAJQALAJAEAKIAAh5IA0AAIAAEsIg0AAIAAgkQgEAKgKAJQgJAJgQAGQgQAGgWABQgggBgYgNgAgygMQgSARAAAkQAAAjASATQASASAgABQAegBARgPQASgQABgeIAAgYQgCgcgRgQQgRgPgdgBQggABgTATg");
	this.shape_758.setTransform(972.1,731.575);

	this.shape_759 = new cjs.Shape();
	this.shape_759.graphics.f("#666666").s().p("Ag9BlQgUgIgOgVQgNgVgBglIAAh7IAyAAIAAB2QAAAXAIAOQAIANALAGQANAGAOAAQAeAAAQgRQAQgRABgfIAAhzIA0AAIAADWIg0AAIAAgkQgEAJgLAKQgJAJgQAGQgPAGgWABQgWAAgUgJg");
	this.shape_759.setTransform(945.1,735.875);

	this.shape_760 = new cjs.Shape();
	this.shape_760.graphics.f("#666666").s().p("AgOCGQgTgJgKgUQgLgUAAgcIAAhaIgYAAIAAgqIAYAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAIAMQAJANASABQAJAAAIgDQAJgBAHgEIAPAjQgKAHgNAEQgNAEgQAAQgYAAgRgKg");
	this.shape_760.setTransform(923.5,732.5);

	this.shape_761 = new cjs.Shape();
	this.shape_761.graphics.f("#666666").s().p("AgPCGQgSgJgKgUQgLgUAAgcIAAhaIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAIAMQAIANATABQAKAAAHgDQAJgBAHgEIAQAjQgLAHgNAEQgNAEgQAAQgYAAgSgKg");
	this.shape_761.setTransform(894.45,732.5);

	this.shape_762 = new cjs.Shape();
	this.shape_762.graphics.f("#666666").s().p("AgOCGQgTgJgKgUQgLgUAAgcIAAhaIgYAAIAAgqIAYAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAIAMQAJANASABQAJAAAIgDQAJgBAHgEIAPAjQgKAHgNAEQgNAEgQAAQgYAAgRgKg");
	this.shape_762.setTransform(876.7,732.5);

	this.shape_763 = new cjs.Shape();
	this.shape_763.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQAMgOATgGQATgHAVABIBOAAQgBgYgOgMQgPgNgbgBQgUAAgUAGQgVAGgQANIgVgiQALgJAQgHQAQgIASgEQATgDATAAQAQAAATAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgTAJgaAAQgWAAgUgHgAgvASQgLAJAAAOQAAANAIAHQAGAIAMADQAKAEAMAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgNAKg");
	this.shape_763.setTransform(853.55,735.625);

	this.shape_764 = new cjs.Shape();
	this.shape_764.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagPAjAAQAjAAAbAPQAaAOAPAZQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_764.setTransform(1766.375,683.75);

	this.shape_765 = new cjs.Shape();
	this.shape_765.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagPAjAAQAjAAAbAPQAaAOAPAZQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_765.setTransform(1738.675,683.75);

	this.shape_766 = new cjs.Shape();
	this.shape_766.graphics.f("#666666").s().p("AgzBjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAbgPAiAAQAhAAAZANQAZAMAPAXIgmAZQgJgOgQgHQgPgIgUAAQggAAgSATQgTASAAAfQAAAgATASQASASAgABQAUAAAPgHQAQgIAJgOIAmAZQgPAXgZAMQgZAMghAAQgiABgbgOg");
	this.shape_766.setTransform(1712.575,683.75);

	this.shape_767 = new cjs.Shape();
	this.shape_767.graphics.f("#666666").s().p("AA7CXIAAh3QAAgYgIgMQgIgOgMgFQgMgGgNAAQgfABgQARQgQAQgBAfIAABzIgyAAIAAktIAyAAIAAB7QAEgJALgKQAJgKAQgFQAPgGAWgBQAWAAAUAIQAVAJANAVQAOAVAAAkIAAB8g");
	this.shape_767.setTransform(1618.6,679.45);

	this.shape_768 = new cjs.Shape();
	this.shape_768.graphics.f("#666666").s().p("Ag2CbIAAisIgZAAIABgqIAYAAIAAgLQABgbAKgTQALgTASgJQARgKAXAAQARAAANAEQANAEAKAHIgQAjIgMgFQgHgDgJAAQgUAAgKAMQgIAKAAAUIAAALIA/AAIAAAqIg/AAIAACsg");
	this.shape_768.setTransform(1563,679);

	this.shape_769 = new cjs.Shape();
	this.shape_769.graphics.f("#666666").s().p("Ag2CbIAAisIgZAAIABgqIAYAAIAAgLQABgbAKgTQAKgTATgJQARgKAYAAQAQAAANAEQANAEALAHIgRAjIgMgFQgHgDgJAAQgUAAgKAMQgJAKAAAUIAAALIBAAAIgBAqIg/AAIAACsg");
	this.shape_769.setTransform(1545.25,679);

	this.shape_770 = new cjs.Shape();
	this.shape_770.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagPAjAAQAjAAAbAPQAaAOAPAZQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_770.setTransform(1522.525,683.75);

	this.shape_771 = new cjs.Shape();
	this.shape_771.graphics.f("#666666").s().p("AA9BsIg9ibIg8CbIg2AAIhUjWIA1AAIA9CaIA9iaIAvAAIA8CaIA9iaIA2AAIhUDWg");
	this.shape_771.setTransform(1430.95,683.75);

	this.shape_772 = new cjs.Shape();
	this.shape_772.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagPAjAAQAjAAAbAPQAaAOAPAZQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_772.setTransform(1398.775,683.75);

	this.shape_773 = new cjs.Shape();
	this.shape_773.graphics.f("#666666").s().p("AA7CXIAAh3QAAgYgIgMQgIgOgMgFQgMgGgNAAQgfABgQARQgQAQgBAfIAABzIgyAAIAAktIAyAAIAAB7QAEgJALgKQAJgKAQgFQAPgGAWgBQAWAAAUAIQAVAJANAVQAOAVAAAkIAAB8g");
	this.shape_773.setTransform(1371.1,679.45);

	this.shape_774 = new cjs.Shape();
	this.shape_774.graphics.f("#666666").s().p("AhVCbQgLgCgKgFIAOgoIAKACQAEACAFAAQALAAAIgHQAJgGAGgMIAEgIIAGgMIADgJIhhjWIA0AAIBHCcIBHicIA1AAIh5EIQgKAYgTAMQgRANgXAAQgJAAgKgCg");
	this.shape_774.setTransform(1262.5,688.725);

	this.shape_775 = new cjs.Shape();
	this.shape_775.graphics.f("#666666").s().p("AA9BsIg9ibIg8CbIg2AAIhVjWIA2AAIA9CaIA9iaIAuAAIA9CaIA+iaIA2AAIhWDWg");
	this.shape_775.setTransform(1205.65,683.75);

	this.shape_776 = new cjs.Shape();
	this.shape_776.graphics.f("#666666").s().p("Ag+BpQgUgGgMgPQgLgPgBgYQAAgZANgPQAMgOAUgGQASgHAVABIBOAAQgBgYgPgMQgPgNgagBQgVAAgTAGQgVAGgQANIgUgiQAKgJAQgHQAQgIASgEQATgDATAAQAQAAAUAEQASAEAQALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgTAJgbAAQgWAAgSgHgAgvASQgKAJgBAOQAAANAIAHQAGAIAMADQALAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgZAAgMAKg");
	this.shape_776.setTransform(1161.1,683.725);

	this.shape_777 = new cjs.Shape();
	this.shape_777.graphics.f("#666666").s().p("AhCCLQgYgOgNgZQgNgZgBgiQABgiAMgYQANgaAYgOQAXgNAhgBQAVABAPAFQAQAGALAJQAKAJAFAKIAAh5IAyAAIAAEsIgyAAIAAgkQgFAKgKAJQgKAJgQAGQgPAGgWABQgggBgXgNgAgxgMQgTARAAAkQAAAjATATQARASAgABQAegBARgPQARgQADgeIAAgYQgDgcgRgQQgRgPgegBQgfABgSATg");
	this.shape_777.setTransform(1100.85,679.675);

	this.shape_778 = new cjs.Shape();
	this.shape_778.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQANgOASgGQAUgHAUABIBOAAQgBgYgOgMQgQgNgagBQgVAAgUAGQgUAGgQANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQATAEAQALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgXAAgTgHgAguASQgMAJAAAOQAAANAHAHQAIAIAKADQAMAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_778.setTransform(1046.4,683.725);

	this.shape_779 = new cjs.Shape();
	this.shape_779.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagPAjAAQAjAAAbAPQAaAOAPAZQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_779.setTransform(959.325,683.75);

	this.shape_780 = new cjs.Shape();
	this.shape_780.graphics.f("#666666").s().p("AA7CXIAAh3QgBgYgHgMQgIgOgMgFQgMgGgOAAQgeABgQARQgQAQgBAfIAABzIgzAAIAAktIAzAAIAAB7QAEgJALgKQAJgKAQgFQAQgGAVgBQAVAAAVAIQAUAJAOAVQAOAVABAkIAAB8g");
	this.shape_780.setTransform(920.8,679.45);

	this.shape_781 = new cjs.Shape();
	this.shape_781.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQANgOASgGQAUgHAUABIBOAAQgBgYgOgMQgPgNgbgBQgVAAgUAGQgTAGgRANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQATAEAQALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgWAAgUgHgAguASQgMAJAAAOQAAANAHAHQAIAIAKADQAMAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_781.setTransform(870,683.725);

	this.shape_782 = new cjs.Shape();
	this.shape_782.graphics.f("#666666").s().p("Ag2CbIAAisIgZAAIABgqIAYAAIAAgLQABgbAKgTQALgTASgJQARgKAXAAQARAAANAEQANAEALAHIgRAjIgMgFQgHgDgJAAQgVAAgJAMQgJAKABAUIAAALIA/AAIAAAqIg/AAIAACsg");
	this.shape_782.setTransform(849.75,679);

	this.shape_783 = new cjs.Shape();
	this.shape_783.graphics.f("#666666").s().p("AgZBrIhijWIA1AAIBGCdIBIidIA0AAIhhDWg");
	this.shape_783.setTransform(1729.2,631.85);

	this.shape_784 = new cjs.Shape();
	this.shape_784.graphics.f("#666666").s().p("AgPCGQgSgJgKgUQgLgUAAgdIAAhZIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIBAAAIAAAqIhAAAIAABYQAAAVAIAMQAIAMATABQAKAAAHgCQAJgBAHgFIAQAjQgLAIgNAFQgNADgQAAQgYAAgSgKg");
	this.shape_784.setTransform(1652.35,628.7);

	this.shape_785 = new cjs.Shape();
	this.shape_785.graphics.f("#666666").s().p("Ag+BpQgUgGgMgPQgLgPgBgYQAAgZANgPQAMgOAUgGQATgHATABIBPAAQgBgYgPgMQgPgNgZgBQgWAAgUAGQgTAGgRANIgUgiQAKgJARgHQAPgIASgEQATgDATAAQAQAAAUAEQASAEARALQAQAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgUAJgaAAQgWAAgSgHgAgvASQgKAJgBAOQAAANAHAHQAIAIAKADQALAEAMAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgZAAgMAKg");
	this.shape_785.setTransform(1629.2,631.825);

	this.shape_786 = new cjs.Shape();
	this.shape_786.graphics.f("#666666").s().p("AA7CWIAAh2QgBgXgHgNQgHgOgMgFQgNgGgNAAQgfAAgQASQgQAQgBAfIAAByIgzAAIAAkrIAzAAIAAB6QAEgKAKgJQAKgJAQgHQAPgFAWgBQAVAAAVAJQAUAIAOAVQAOAVAAAkIAAB7g");
	this.shape_786.setTransform(1602.7,627.55);

	this.shape_787 = new cjs.Shape();
	this.shape_787.graphics.f("#666666").s().p("AgPCGQgSgJgKgUQgLgUAAgdIAAhZIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAIAMQAIAMATABQAKAAAHgCQAJgBAHgFIAQAjQgLAIgNAFQgNADgQAAQgYAAgSgKg");
	this.shape_787.setTransform(1579.8,628.7);

	this.shape_788 = new cjs.Shape();
	this.shape_788.graphics.f("#666666").s().p("AgPCGQgSgJgLgUQgJgUgBgdIAAhZIgZAAIAAgqIAZAAIAAhEIAzAAIAABEIA/AAIAAAqIg/AAIAABYQgBAVAIAMQAIAMAUABQAIAAAIgCQAIgBAIgFIAPAjQgKAIgNAFQgNADgQAAQgYAAgSgKg");
	this.shape_788.setTransform(1541.85,628.7);

	this.shape_789 = new cjs.Shape();
	this.shape_789.graphics.f("#666666").s().p("AgaCSQgPgGgKgJQgKgJgFgKIAAAkIgyAAIAAksIAyAAIAAB5QAFgKALgJQAKgJAQgGQAQgFAUgBQAhABAYANQAXAOANAaQAMAYAAAiQAAAigNAZQgNAZgXAOQgYANggABQgWgBgQgGgAgtgRQgSAPgDAeIAAAYQADAgASAPQASAPAbAAQAhgBASgSQASgTAAgjQAAgjgTgSQgSgTgggBQgbAAgSAPg");
	this.shape_789.setTransform(1478.775,627.775);

	this.shape_790 = new cjs.Shape();
	this.shape_790.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQAMgOATgGQAUgHAUABIBOAAQgBgYgOgMQgPgNgbgBQgUAAgVAGQgUAGgQANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgUAJgZAAQgWAAgUgHgAgvASQgLAJAAAOQAAANAHAHQAIAIALADQAKAEAMAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgNAKg");
	this.shape_790.setTransform(1450.6,631.825);

	this.shape_791 = new cjs.Shape();
	this.shape_791.graphics.f("#666666").s().p("Ag9BsIAAjWIAzABIAAAkQAFgKAIgHQAJgJAOgGQAPgFAUgBIAAAqQgfAAgUANQgSAOgCAiIAABwg");
	this.shape_791.setTransform(1430.8,631.8);

	this.shape_792 = new cjs.Shape();
	this.shape_792.graphics.f("#666666").s().p("Ag+BpQgUgGgMgPQgLgPgBgYQAAgZANgPQAMgOAUgGQASgHAVABIBOAAQgBgYgPgMQgPgNgagBQgVAAgTAGQgVAGgQANIgUgiQAKgJARgHQAPgIASgEQATgDATAAQAQAAAUAEQASAEAQALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgTAJgbAAQgWAAgSgHgAgvASQgKAJgBAOQAAANAIAHQAGAIAMADQALAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgZAAgMAKg");
	this.shape_792.setTransform(1389.25,631.825);

	this.shape_793 = new cjs.Shape();
	this.shape_793.graphics.f("#666666").s().p("AA7CWIAAh2QgBgXgHgNQgIgOgMgFQgMgGgOAAQgeAAgQASQgQAQgBAfIAAByIgzAAIAAkrIAzAAIAAB6QAEgKALgJQAJgJAQgHQAQgFAVgBQAVAAAVAJQAVAIANAVQAOAVABAkIAAB7g");
	this.shape_793.setTransform(1289.9,627.55);

	this.shape_794 = new cjs.Shape();
	this.shape_794.graphics.f("#666666").s().p("AgzBjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAbgNAiAAQAhgBAZANQAZAMAPAXIgmAZQgJgOgQgIQgPgHgUAAQggABgSASQgTASAAAfQAAAgATASQASASAgABQAUAAAPgHQAQgIAJgOIAmAZQgPAXgZAMQgZANghAAQgiAAgbgOg");
	this.shape_794.setTransform(1264.725,631.85);

	this.shape_795 = new cjs.Shape();
	this.shape_795.graphics.f("#666666").s().p("AA7CWIAAh2QAAgXgIgNQgIgOgMgFQgMgGgOAAQgeAAgQASQgQAQgBAfIAAByIgyAAIAAkrIAyAAIAAB6QAEgKALgJQAJgJAQgHQAQgFAVgBQAWAAAUAJQAVAIANAVQAOAVAAAkIAAB7g");
	this.shape_795.setTransform(1227.9,627.55);

	this.shape_796 = new cjs.Shape();
	this.shape_796.graphics.f("#666666").s().p("AA9BrIg9iZIg8CZIg2AAIhVjWIA2AAIA9CaIA9iaIAvAAIA9CaIA8iaIA2AAIhUDWg");
	this.shape_796.setTransform(1193.55,631.85);

	this.shape_797 = new cjs.Shape();
	this.shape_797.graphics.f("#666666").s().p("AgWAxIgBAAIgCgBIgBgBIAAgDIACgCQAJgIAEgKQAFgKABgJQgKgCgGgGQgFgHAAgLQAAgMAHgIQAHgHAMAAQAMAAAIAHQAHAIAAAMQAAANgDALQgEANgLAMQgKALgVAKg");
	this.shape_797.setTransform(1148.0625,642.8);

	this.shape_798 = new cjs.Shape();
	this.shape_798.graphics.f("#666666").s().p("Ag8BsIAAjWIAyABIAAAkQAEgKAJgHQAJgJAOgGQAPgFAUgBIAAAqQgfAAgTANQgTAOgCAiIAABwg");
	this.shape_798.setTransform(1136.7,631.8);

	this.shape_799 = new cjs.Shape();
	this.shape_799.graphics.f("#666666").s().p("ABICWIAAh+IiQAAIAAB+IgyAAIAAkrIAyAAIAACDICQAAIAAiDIAzAAIAAErg");
	this.shape_799.setTransform(1001.525,627.55);

	this.shape_800 = new cjs.Shape();
	this.shape_800.graphics.f("#666666").s().p("AhDCLQgXgOgNgZQgNgZAAgiQAAgiAMgYQANgaAXgOQAYgNAhgBQAUABAQAFQAQAGAKAJQALAJAEAKIAAh5IA0AAIAAEsIg0AAIAAgkQgEAKgJAJQgKAJgQAGQgQAGgWABQgggBgYgNgAgygMQgRARgBAkQABAjARATQASASAgABQAegBARgPQASgQABgeIAAgYQgCgcgRgQQgRgPgdgBQggABgTATg");
	this.shape_800.setTransform(952.85,627.775);

	this.shape_801 = new cjs.Shape();
	this.shape_801.graphics.f("#666666").s().p("AgYCWIAAkrIAxAAIAAErg");
	this.shape_801.setTransform(896.925,627.55);

	this.shape_802 = new cjs.Shape();
	this.shape_802.graphics.f("#666666").s().p("Ag/BpQgSgGgNgPQgLgPgBgYQABgZAMgPQAMgOAUgGQASgHAVABIBOAAQgBgYgPgMQgPgNgagBQgVAAgTAGQgVAGgQANIgVgiQALgJAQgHQAQgIASgEQATgDATAAQAQAAATAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgTAJgaAAQgXAAgTgHgAgvASQgLAJAAAOQAAANAIAHQAGAIAMADQALAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgZAAgMAKg");
	this.shape_802.setTransform(877.95,631.825);

	this.shape_803 = new cjs.Shape();
	this.shape_803.graphics.f("#666666").s().p("AgzBjQgagOgPgaQgOgZgBgiQABghAOgZQAPgaAagOQAbgNAiAAQAhgBAZANQAZAMAPAXIgmAZQgJgOgQgIQgPgHgUAAQggABgSASQgTASAAAfQAAAgATASQASASAgABQAUAAAPgHQAQgIAJgOIAmAZQgPAXgZAMQgZANghAAQgiAAgbgOg");
	this.shape_803.setTransform(853.025,631.85);

	this.shape_804 = new cjs.Shape();
	this.shape_804.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAQQATAPAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAWIB/AAIAAAAg");
	this.shape_804.setTransform(1777.4391,579.95);

	this.shape_805 = new cjs.Shape();
	this.shape_805.graphics.f("#666666").s().p("ABICWIAAh/IiQAAIAAB/IgyAAIAAkrIAyAAIAACDICQAAIAAiDIAzAAIAAErg");
	this.shape_805.setTransform(1749.275,575.65);

	this.shape_806 = new cjs.Shape();
	this.shape_806.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_806.setTransform(1649.575,579.95);

	this.shape_807 = new cjs.Shape();
	this.shape_807.graphics.f("#666666").s().p("AgPCGQgSgJgKgUQgLgUAAgcIAAhaIgYAAIAAgqIAYAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAIAMQAIANATABQAJAAAIgDQAJgBAHgEIAQAjQgLAHgNAEQgNAEgQAAQgYAAgSgKg");
	this.shape_807.setTransform(1616.6,576.8);

	this.shape_808 = new cjs.Shape();
	this.shape_808.graphics.f("#666666").s().p("AgPCGQgSgJgLgUQgKgUAAgcIAAhaIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIBAAAIAAAqIhAAAIAABYQAAAVAIAMQAJANASABQAKAAAHgDQAJgBAHgEIAQAjQgLAHgNAEQgNAEgQAAQgYAAgSgKg");
	this.shape_808.setTransform(1587.55,576.8);

	this.shape_809 = new cjs.Shape();
	this.shape_809.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAQQATAPAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAWIB/AAIAAAAg");
	this.shape_809.setTransform(1564.9391,579.95);

	this.shape_810 = new cjs.Shape();
	this.shape_810.graphics.f("#666666").s().p("Ag9BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAjABQAjgBAbAOQAaAOAPAaQAOAZABAhQgBAigOAZQgPAZgaAOQgbAOgjABQgjgBgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_810.setTransform(1464.875,579.95);

	this.shape_811 = new cjs.Shape();
	this.shape_811.graphics.f("#666666").s().p("Ag+CJQgjgUgUgjQgTgjgBgvQABguATgjQAUgjAjgUQAjgTAugBQAlABAfANQAeAMAVAYIgnAgQgOgQgUgIQgVgJgZAAQgfAAgYAOQgYANgNAYQgOAZAAAfQAAAgAOAYQANAZAYANQAYANAfABQAZAAAVgJQAUgJAOgPIAnAgQgVAYgeAMQgfANglABQgugBgjgTg");
	this.shape_811.setTransform(1435.975,575.775);

	this.shape_812 = new cjs.Shape();
	this.shape_812.graphics.f("#666666").s().p("AgsCYQgRgEgNgGQgMgGgHgGIAXggQAJAGAPAGQAPAGAWAAQALAAANgDQANgCAMgIQAMgIAHgOQAHgOAAgWIAAgRQgEAKgLAJQgKAJgQAFQgQAGgUABQghgBgYgOQgXgOgNgZQgMgYAAgiQAAgiANgZQANgZAXgOQAYgOAgAAQAWAAAQAHQAPAFAKAKQAKAJAEAJIAAgkIAzAAIAADAQAAAhgKAWQgKAWgSAOQgRAOgWAFQgWAHgXAAQgWAAgRgFgAgyhiQgSATAAAjQAAAjATASQASATAfABQAcAAASgPQASgOACgfIAAgZQgCgfgSgPQgSgPgcAAQggAAgSATg");
	this.shape_812.setTransform(1346.075,584.45);

	this.shape_813 = new cjs.Shape();
	this.shape_813.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAQQATAPAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAWIB/AAIAAAAg");
	this.shape_813.setTransform(1285.0891,579.95);

	this.shape_814 = new cjs.Shape();
	this.shape_814.graphics.f("#666666").s().p("AiECWIAAkrIB1AAQAsAAAhASQAiATASAiQATAiAAAtQAAAugTAgQgSAigiASQghAUgsgBgAhRBqIA9AAQAeAAAYgNQAXgOANgXQANgYAAghQAAgfgNgYQgNgXgXgNQgYgNgeAAIg9AAg");
	this.shape_814.setTransform(1256.325,575.65);

	this.shape_815 = new cjs.Shape();
	this.shape_815.graphics.f("#666666").s().p("AgPCGQgSgJgLgUQgKgUAAgcIAAhaIgZAAIAAgqIAZAAIAAhEIAyAAIAABEIBAAAIAAAqIhAAAIAABYQAAAVAIAMQAIANATABQAKAAAHgDQAJgBAHgEIAQAjQgLAHgNAEQgNAEgQAAQgYAAgSgKg");
	this.shape_815.setTransform(1199.2,576.8);

	this.shape_816 = new cjs.Shape();
	this.shape_816.graphics.f("#666666").s().p("Ag9BsIAAjWIAzAAIAAAkQAFgJAHgIQAKgIAOgFQAPgGAVgBIAAAqQgggBgUAOQgSAOgCAhIAABxg");
	this.shape_816.setTransform(1181.3,579.9);

	this.shape_817 = new cjs.Shape();
	this.shape_817.graphics.f("#666666").s().p("AA7CWIAAh2QAAgXgIgNQgIgNgLgGQgMgGgOAAQgfAAgQASQgQAQgBAgIAABxIgzAAIAAkrIAzAAIAAB6QAEgJAKgKQAKgKAQgFQAPgHAWAAQAVAAAVAJQAVAIANAVQAOAVAAAkIAAB7g");
	this.shape_817.setTransform(1147.65,575.65);

	this.shape_818 = new cjs.Shape();
	this.shape_818.graphics.f("#666666").s().p("AAKCfQgnAAgggLQghgMgagSIAagnQAXAQAaAHQAbAIAbAAQAcAAAPgIQAPgJACgPQABgOgKgLQgLgKgRgIQgSgIgTgGQghgLgZgMQgYgNgNgSQgNgSABgaQACgeAQgSQARgRAYgIQAZgIAaAAQAgABAdAKQAdAKAWAQIgXAnQgMgJgUgIQgVgIgbgDIgEAAIgFAAQgaAAgOAJQgPAJgCAQQAAANAKALQAKAKASAJQASAIAVAGQAfAKAXALQAYAMAMATQANASAAAbQgCAfgQARQgQASgZAIQgXAHgZAAIgEAAg");
	this.shape_818.setTransform(1119.7259,575.6251);

	this.shape_819 = new cjs.Shape();
	this.shape_819.graphics.f("#666666").s().p("Ag7AXIAAgtIB3AAIAAAtg");
	this.shape_819.setTransform(1096.675,579.25);

	this.shape_820 = new cjs.Shape();
	this.shape_820.graphics.f("#666666").s().p("AgYCWIAAj+IhjAAIAAgtID3AAIAAAtIhjAAIAAD+g");
	this.shape_820.setTransform(1073.35,575.65);

	this.shape_821 = new cjs.Shape();
	this.shape_821.graphics.f("#666666").s().p("AhDCLQgXgOgNgZQgNgZAAgiQAAgiAMgYQANgaAXgOQAYgNAhgBQAVABAPAFQAQAGALAJQAJAJAFAKIAAh5IAzAAIAAEsIgzAAIAAgkQgEAKgJAJQgLAJgPAGQgQAGgWABQgggBgYgNgAgygMQgRARgBAkQABAjARATQATASAfABQAegBARgPQARgQACgeIAAgYQgCgcgRgQQgRgPgegBQgfABgTATg");
	this.shape_821.setTransform(1012.45,575.875);

	this.shape_822 = new cjs.Shape();
	this.shape_822.graphics.f("#666666").s().p("Ag5BiQgagOgPgZQgOgZgBgiQABghAOgZQAPgaAagOQAagOAiABQAcgBAWALQAVAKAOARQAPARAGAWQAGAWgBAWIixAAQADAfAUAQQATAPAeAAQAUAAAQgIQAQgHAIgMIAfAaQgPAUgZAMQgYAKggABQgigBgbgOgABCgWQgFgVgQgMQgQgNgZAAQgYAAgRAMQgRAMgHAWIB/AAIAAAAg");
	this.shape_822.setTransform(985.7391,579.95);

	this.shape_823 = new cjs.Shape();
	this.shape_823.graphics.f("#666666").s().p("Ag8BsIAAjWIAyAAIAAAkQAEgJAJgIQAJgIAOgFQAPgGAUgBIAAAqQgfgBgTAOQgTAOgCAhIAABxg");
	this.shape_823.setTransform(965.25,579.9);

	this.shape_824 = new cjs.Shape();
	this.shape_824.graphics.f("#666666").s().p("Ag9BlQgUgIgNgVQgOgVgBglIAAh7IAyAAIAAB2QAAAXAIAOQAHANANAGQALAGAOAAQAfAAAQgRQAQgRACgfIAAhzIAyAAIAADWIgyAAIAAgkQgFAJgLAKQgJAJgQAGQgPAGgWABQgWAAgUgJg");
	this.shape_824.setTransform(942.45,580.175);

	this.shape_825 = new cjs.Shape();
	this.shape_825.graphics.f("#666666").s().p("AgPCGQgSgJgLgUQgKgUAAgcIAAhaIgZAAIAAgqIAZAAIAAhEIAzAAIAABEIA/AAIAAAqIg/AAIAABYQgBAVAIAMQAIANAUABQAIAAAJgDQAHgBAIgEIAPAjQgKAHgNAEQgNAEgQAAQgYAAgSgKg");
	this.shape_825.setTransform(920.85,576.8);

	this.shape_826 = new cjs.Shape();
	this.shape_826.graphics.f("#666666").s().p("AgYCWIAAkrIAxAAIAAErg");
	this.shape_826.setTransform(905.425,575.65);

	this.shape_827 = new cjs.Shape();
	this.shape_827.graphics.f("#666666").s().p("Ag9BlQgUgIgNgVQgOgVgBglIAAh7IAyAAIAAB2QAAAXAIAOQAIANAMAGQAMAGAOAAQAeAAAQgRQAQgRACgfIAAhzIAyAAIAADWIgyAAIAAgkQgFAJgLAKQgJAJgQAGQgQAGgVABQgWAAgUgJg");
	this.shape_827.setTransform(886.3,580.175);

	this.shape_828 = new cjs.Shape();
	this.shape_828.graphics.f("#666666").s().p("Ag+CJQgjgUgUgjQgTgjgBgvQABguATgjQAUgjAjgUQAjgTAugBQAlABAfANQAeAMAVAYIgnAgQgOgQgUgIQgVgJgZAAQgfAAgYAOQgYANgNAYQgOAZAAAfQAAAgAOAYQANAZAYANQAYANAfABQAZAAAVgJQAUgJAOgPIAnAgQgVAYgeAMQgfANglABQgugBgjgTg");
	this.shape_828.setTransform(856.625,575.775);

	this.shape_829 = new cjs.Shape();
	this.shape_829.graphics.f("#666666").s().p("AA7CXIAAh3QAAgYgIgMQgHgOgMgFQgMgGgOAAQgfABgQARQgQAQgBAfIAABzIgzAAIAAktIAzAAIAAB7QAEgJAKgKQAKgJAQgHQAPgFAWgBQAVAAAVAIQAUAJAOAVQAOAVAAAkIAAB8g");
	this.shape_829.setTransform(1777.2,523.75);

	this.shape_830 = new cjs.Shape();
	this.shape_830.graphics.f("#666666").s().p("AgsCZQgRgFgNgGQgMgGgHgGIAXggQAJAHAPAFQAPAGAWABQALAAANgEQANgCAMgIQAMgIAHgNQAHgPAAgVIAAgSQgEAKgLAJQgKAJgQAGQgQAFgUAAQghAAgYgNQgXgOgNgaQgMgYAAgiQAAgiANgZQANgZAXgOQAYgOAgAAQAWABAQAGQAPAGAKAJQAKAJAEAKIAAgkIAzAAIAAC/QAAAhgKAVQgKAXgSANQgRAOgWAGQgWAHgXAAQgWAAgRgEgAgyhiQgSATAAAjQAAAjATASQASATAfABQAcgBASgPQASgOACgfIAAgYQgCgfgSgPQgSgPgcAAQggABgSASg");
	this.shape_830.setTransform(1748.775,532.55);

	this.shape_831 = new cjs.Shape();
	this.shape_831.graphics.f("#666666").s().p("ABICXIAAh/IiQAAIAAB/IgyAAIAAktIAyAAIAACEICQAAIAAiEIAzAAIAAEtg");
	this.shape_831.setTransform(1708.925,523.75);

	this.shape_832 = new cjs.Shape();
	this.shape_832.graphics.f("#666666").s().p("Ag9BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagOAjgBQAjABAbAOQAaAOAPAZQAOAZABAhQgBAigOAZQgPAagaAOQgbAOgjgBQgjABgagOgAgygxQgTASgBAfQABAgATASQASASAgABQAggBATgSQATgSAAggQAAgfgTgSQgTgTggAAQggAAgSATg");
	this.shape_832.setTransform(1614.675,528.05);

	this.shape_833 = new cjs.Shape();
	this.shape_833.graphics.f("#666666").s().p("Ag2CbIAAisIgZAAIABgqIAYAAIAAgLQABgbAKgTQALgTASgJQARgKAXAAQARAAANAEQANAEAKAHIgQAjIgMgFQgHgDgJAAQgVAAgJAMQgIAKAAAUIAAALIA/AAIAAAqIg/AAIAACsg");
	this.shape_833.setTransform(1593.25,523.3);

	this.shape_834 = new cjs.Shape();
	this.shape_834.graphics.f("#666666").s().p("AgsCZQgRgFgNgGQgMgGgHgGIAXggQAJAHAPAFQAPAGAWABQALAAANgEQANgCAMgIQAMgIAHgNQAHgPAAgVIAAgSQgEAKgLAJQgKAJgQAGQgQAFgUAAQghAAgYgNQgXgOgNgaQgMgYAAgiQAAgiANgZQANgZAXgOQAYgOAgAAQAWABAQAGQAPAGAKAJQAKAJAEAKIAAgkIAzAAIAAC/QAAAhgKAVQgKAXgSANQgRAOgWAGQgWAHgXAAQgWAAgRgEgAgyhiQgSATAAAjQAAAjATASQASATAfABQAcgBASgPQASgOACgfIAAgYQgCgfgSgPQgSgPgcAAQggABgSASg");
	this.shape_834.setTransform(1493.825,532.55);

	this.shape_835 = new cjs.Shape();
	this.shape_835.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagOAigBQAcABAWAJQAVALAOARQAPASAGAVQAGAWgBAWIixAAQADAfAUAQQATAQAeAAQAUgBAQgHQAQgJAIgKIAfAZQgPAVgZALQgYALgggBQgiABgbgOgABCgXQgFgTgQgNQgQgMgZgBQgYABgRALQgRAMgHAVIB/AAIAAAAg");
	this.shape_835.setTransform(1432.8391,528.05);

	this.shape_836 = new cjs.Shape();
	this.shape_836.graphics.f("#666666").s().p("AhDCLQgXgOgNgZQgNgZAAgiQAAgiAMgYQANgaAXgOQAYgNAhgBQAVABAPAFQAQAGALAJQAJAJAFAKIAAh5IAzAAIAAEsIgzAAIAAgkQgEAKgJAJQgLAJgPAGQgQAGgWABQgggBgYgNgAgygMQgRARgBAkQABAjARATQATASAfABQAegBARgPQARgQACgeIAAgYQgCgcgRgQQgRgPgegBQgfABgTATg");
	this.shape_836.setTransform(1405.3,523.975);

	this.shape_837 = new cjs.Shape();
	this.shape_837.graphics.f("#666666").s().p("Ag9BsIAAjWIAzAAIAAAkQAFgIAHgJQAKgIAOgFQAPgGAUgBIAAAqQgfgBgUAOQgSAOgCAiIAABwg");
	this.shape_837.setTransform(1335.85,528);

	this.shape_838 = new cjs.Shape();
	this.shape_838.graphics.f("#666666").s().p("Ag5BjQgagOgPgaQgOgZgBgiQABghAOgZQAPgZAagOQAagOAigBQAcABAWAJQAVALAOARQAPASAGAVQAGAWgBAWIixAAQADAfAUAQQATAQAeAAQAUgBAQgHQAQgJAIgKIAfAZQgPAVgZALQgYALgggBQgiABgbgOgABCgXQgFgTgQgNQgQgMgZgBQgYABgRALQgRAMgHAVIB/AAIAAAAg");
	this.shape_838.setTransform(1313.3391,528.05);

	this.shape_839 = new cjs.Shape();
	this.shape_839.graphics.f("#666666").s().p("AgPCHQgSgLgKgTQgLgUAAgdIAAhZIgYAAIAAgqIAYAAIAAhEIAyAAIAABEIA/AAIAAAqIg/AAIAABYQAAAVAIAMQAIANATAAQAJABAIgCQAJgCAHgFIAPAkQgKAIgNADQgNAEgQAAQgYAAgSgJg");
	this.shape_839.setTransform(1292.15,524.9);

	this.shape_840 = new cjs.Shape();
	this.shape_840.graphics.f("#666666").s().p("Ag9BsIAAjWIAzAAIAAAkQAEgIAIgJQAKgIAOgFQAPgGAVgBIAAAqQgggBgTAOQgTAOgCAiIAABwg");
	this.shape_840.setTransform(1225.2,528);

	this.shape_841 = new cjs.Shape();
	this.shape_841.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQANgOASgGQAUgHATABIBPAAQgBgYgOgMQgQgNgZgBQgWAAgUAGQgTAGgRANIgVgiQAMgJAPgHQAQgIATgEQASgDATAAQARAAASAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgTAJQgVAJgZAAQgXAAgTgHgAguASQgMAJAAAOQAAANAHAHQAIAIAKADQAMAEALAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgYAAgMAKg");
	this.shape_841.setTransform(1202.55,528.025);

	this.shape_842 = new cjs.Shape();
	this.shape_842.graphics.f("#666666").s().p("AA7CXIAAh3QgBgYgHgMQgIgOgMgFQgMgGgOAAQgeABgQARQgQAQgBAfIAABzIgzAAIAAktIAzAAIAAB7QAEgJALgKQAJgJAQgHQAQgFAVgBQAVAAAVAIQAVAJANAVQAOAVABAkIAAB8g");
	this.shape_842.setTransform(1176.05,523.75);

	this.shape_843 = new cjs.Shape();
	this.shape_843.graphics.f("#666666").s().p("Ag/BpQgSgGgMgPQgMgPgBgYQAAgZANgPQAMgOATgGQATgHAVABIBOAAQgBgYgOgMQgPgNgbgBQgUAAgUAGQgVAGgQANIgVgiQALgJAQgHQAQgIASgEQATgDATAAQAQAAATAEQAUAEAPALQARAKAKASQAKASAAAaIAACAIgyAAIAAgdQgNAPgUAJQgTAJgaAAQgWAAgUgHgAgvASQgLAJAAAOQAAANAIAHQAGAIAMADQAKAEAMAAQANAAANgEQAOgFALgIQALgJAFgOIAAgcIhDAAQgZAAgMAKg");
	this.shape_843.setTransform(1076.75,528.025);

	this.shape_844 = new cjs.Shape();
	this.shape_844.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_844.setTransform(986.075,523.225);

	this.shape_845 = new cjs.Shape();
	this.shape_845.graphics.f("#666666").s().p("AgYCcIgBjWIAyAAIAADWgAgVhmQgIgIgBgOQABgOAIgIQAIgIANgBQAOABAIAIQAIAIABAOQgBAOgIAIQgIAIgOAAQgNAAgIgIg");
	this.shape_845.setTransform(902.725,523.225);

	this.shape_846 = new cjs.Shape();
	this.shape_846.graphics.f("#666666").s().p("AA7CXIAAh3QgBgYgHgMQgIgOgMgFQgMgGgOAAQgeABgQARQgQAQgBAfIAABzIgyAAIAAktIAyAAIAAB7QAEgJALgKQAJgJAQgHQAQgFAVgBQAVAAAVAIQAUAJAOAVQAOAVABAkIAAB8g");
	this.shape_846.setTransform(883.55,523.75);

	this.shape_847 = new cjs.Shape();
	this.shape_847.graphics.f("#F47820").s().p("AhOEpQgEgCgKABIgTABIgMABQgHAAgFgBIgIgCIgDABIgFABQgBAAgBAAQAAgBAAAAQgBgBAAAAQAAgBAAgBIgBgqIgChkIgChuIgChGIgBg+IABhYQAAguABghQABgiACgFQABgBAIABIARgBIAgABIAEABIDhAFIAEADIAKAHIAJAIQAFAFAAACIAAAfIgBBKIAABMIgBAnQAAADgDAFIgHAJIgIAIIgEAEIgEAAIgLACIgMACIgJAAIgTAAIAkB/IAiB9IAOA2IgKADIgCAAIgHgBIgIgBIgHgBIgNgBIgIgCIgGAAIgMADIgUABIgVACIgIAAIhPk1IgKAAIACDCIACBPIAAAfIgFADIgJADIgLABIgDABIgGgCgAgwiiIgBAgIAFAAIAKAAIALAAIAJAAIAOABQAHAAAGACIAKAAIALgCIAIgCQABAAAAgFIAAgNIgBgNIAAgGQAAgBgOAAIgdgBIgdABIgNgCIgFgBg");
	this.shape_847.setTransform(1014.5917,371.0063);

	this.shape_848 = new cjs.Shape();
	this.shape_848.graphics.f("#F47820").s().p("AAaEsIhEAAIgKAAQgDABgEgBIgLAAIAAgCIgYABIgMABQgHAAgJgCIgLgBIgCABIgGAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBgBAAAAIAAgqIgChkIgDhuIgChGIAAg+IABhXQAAguABgiQABghADgFQAEgDArgBQAsgBA4AAIBjACQAsABADACQABAEACAMIABAZQAAAMgCAEIgDAHIgBAFIABAFIADARIACATQABAIgBACIgiACIhDABIg5ABIgaABIAAAmIAABbIAKAAIAvgBIAsAAQATAAACACIAAAHIgBAPIgBAOIAAAGIgBADQAAABAAAAQgBABABAAQAAABAAABQAAAAAAABQABABAAAEIAAAJQAAAEgCACQgCABABAFIACAJIADAHQAAAAAAABQAAAAAAABQAAAAAAABQAAAAAAABIgFADIgFACIgTAAIgpAAIgqAAIgLAAIAACHIAOAAIBFgBIA/AAQAZAAACABIAAAIIAAAOIgBAOIgBAIIgBAEIAAAEIACAFIAAAJQgBAEgCACQgBABAAAFQAAAFACAEIADAHQAAAAAAABQABAAAAABQAAAAgBABQAAAAAAABIgFADIgFACIgiAAIhGAAg");
	this.shape_848.setTransform(981.7333,371.0917);

	this.shape_849 = new cjs.Shape();
	this.shape_849.graphics.f("#F47820").s().p("AhLEpQgFgCgJABIgTABIgMABQgHAAgGgBIgIgCIgDABIgFABQAAAAgBAAQAAgBgBAAQAAgBAAAAQAAgBAAgBIgBgqIgChkIgDhuIgChGIAAg+IAAhYQAAguACghQABgiACgFQABgBAIABIAQgBIAgABIAEABIDhAFIAFADIAJAHIAKAIQAEAFAAACIAAAfIAABKIgBBMIAAAnQAAADgDAFIgIAJIgIAIIgEAEIgEAAIgLACIgMACIgIAAIgfAAIg9AAIg2AAIACDCIABBPIAAAfIgEADIgKADIgKABIgDABIgGgCgAguiiIAAAgIAEAAIAKAAIALAAIAJAAIANABQAJAAAGACIAKAAIALgCIAHgCQACAAAAgFIAAgNIgBgNIgBgGQAAgBgNAAIgfgBIgcABIgNgCIgFgBg");
	this.shape_849.setTransform(949.2167,371.0063);

	this.shape_850 = new cjs.Shape();
	this.shape_850.graphics.f("#F47820").s().p("AhLEpQgFgCgJABIgTABIgMABQgHAAgGgBIgIgCIgDABIgFABQAAAAgBAAQAAgBgBAAQAAgBAAAAQAAgBAAgBIgBgqIgChkIgDhuIgChGIAAg+IAAhYQAAguACghQABgiACgFQABgBAIABIAQgBIAgABIAEABIDhAFIAFADIAJAHIAKAIQAEAFAAACIAAAfIAABKIgBBMIAAAnQAAADgDAFIgIAJIgIAIIgEAEIgEAAIgLACIgMACIgIAAIgfAAIg9AAIg2AAIACDCIABBPIAAAfIgEADIgKADIgKABIgDABIgGgCgAguiiIAAAgIAEAAIAKAAIALAAIAJAAIANABQAJAAAGACIAKAAIALgCIAHgCQACAAAAgFIAAgNIgBgNIgBgGQAAgBgNAAIgfgBIgcABIgNgCIgFgBg");
	this.shape_850.setTransform(915.8667,371.0063);

	this.shape_851 = new cjs.Shape();
	this.shape_851.graphics.f("#F47820").s().p("AhrEpIgegiIgBidIAAjPIABigIAAgNIAZgVIADAAIALgBIBNAAIBMAAQAhAAAIABQAHACAHAEQAGAEAGAFIAIAIIADADIAGBaIAAAjIgBEmIABAAIgBAoIgCA1QgBAYgCAFIgIAKIgKALQgGAEgDAAgAgbi4IAAFyQAAAKAKAAQAJgBALgEQAOgFALAAQADAAAAgEIAAgKIgBgLIgBgHIAAgBIABgBIgBAAIgBk/IgBgPQgBgGgBgBQgVgEgPAAQgQAAAAAJg");
	this.shape_851.setTransform(884.6625,370.6125);

	this.shape_852 = new cjs.Shape();
	this.shape_852.graphics.f("#F47820").s().p("AB/ErQgFgDgJABIgTACIgNABQgGAAgJgCIgLgCIgDABIgFABQgBAAAAAAQAAgBgBAAQAAAAAAgBQAAgBAAgBIgBglIgChbIgChoIgpAAIgkAAIAACeIgBBJIgFADIgLADQgHACgEgCQgFgDgJABIgTACIgNABQgGAAgJgCIgLgCIgDABIgFABQgBAAAAAAQgBgBAAAAQAAAAgBgBQAAgBAAgBIAAgqIgChkIgDhtIgChHIAAg+IAAhXQAAguACgiQABgiACgEQABgBAIAAIAQAAIAIAAQAdgDArAAIADABIAAACIADAGIACAEQABACAAAVIAAAuIAAAwIAAAaIAAAAIAABnIBJgCIAAhCIABhTIAChHQABgdABgDQADgEAXgBIA5AAIAWAAIABAAIACABIAAACIADAGIACAEQABACABAUIAAAsIgBAuIAAAFIAAAaIAAAAIAABtIgBCQIAACAIgBA3IgFADIgLADIgGABIgFgBg");
	this.shape_852.setTransform(853.8417,371.1071);

	this.instance_14 = new lib.OrangeWhiteGradientCreativePortfolioPresentation4();
	this.instance_14.setTransform(57,112,0.8796,0.8796);

	this.instance_15 = new lib.OrangeWhiteGradientCreativePortfolioPresentation4();
	this.instance_15.setTransform(57,112,0.8796,0.8796);

	this.instance_16 = new lib.OrangeWhiteGradientCreativePortfolioPresentation4();
	this.instance_16.setTransform(57,112,0.8796,0.8796);

	this.shape_853 = new cjs.Shape();
	this.shape_853.graphics.f().s("#000000").ss(1,1,1).p("AwswtMAhaAAAMAAAAhbMghaAAAg");
	this.shape_853.setTransform(2407.2,823.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_654},{t:this.shape_653},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.shape_652},{t:this.shape_651},{t:this.shape_650},{t:this.shape_649},{t:this.shape_648},{t:this.shape_647},{t:this.shape_646},{t:this.shape_645},{t:this.shape_644},{t:this.shape_643},{t:this.shape_642},{t:this.shape_641},{t:this.shape_640},{t:this.shape_639},{t:this.shape_638},{t:this.shape_637},{t:this.shape_636},{t:this.shape_635},{t:this.shape_634},{t:this.shape_633,p:{x:974.225,y:504.725}},{t:this.shape_632,p:{x:999.466,y:504.97}},{t:this.shape_631,p:{x:1025.925,y:509.025}},{t:this.shape_630,p:{x:1045.175,y:500.125}},{t:this.shape_629},{t:this.shape_628},{t:this.shape_627},{t:this.shape_626,p:{x:1178.375,y:500.875}},{t:this.shape_625,p:{x:1203.5,y:509.925}},{t:this.shape_624},{t:this.shape_623},{t:this.shape_622},{t:this.shape_621},{t:this.shape_620},{t:this.shape_619},{t:this.shape_618},{t:this.shape_617},{t:this.shape_616,p:{x:1490.016,y:504.97}},{t:this.shape_615,p:{x:1524.125,y:504.725}},{t:this.shape_614},{t:this.shape_613,p:{x:1587.075,y:504.725}},{t:this.shape_612},{t:this.shape_611},{t:this.shape_610},{t:this.shape_609,p:{x:981.475,y:552.025}},{t:this.shape_608,p:{x:992.275,y:552.55}},{t:this.shape_607,p:{x:1003.075,y:552.55}},{t:this.shape_606,p:{x:1013.925,y:552.025}},{t:this.shape_605,p:{x:1033.925,y:560.925}},{t:this.shape_604},{t:this.shape_603},{t:this.shape_602},{t:this.shape_601},{t:this.shape_600},{t:this.shape_599,p:{x:1179.125,y:552.025}},{t:this.shape_598,p:{x:1196.016,y:556.87}},{t:this.shape_597,p:{x:1242.425,y:556.85}},{t:this.shape_596},{t:this.shape_595},{t:this.shape_594,p:{x:1316.75,y:556.8}},{t:this.shape_593},{t:this.shape_592,p:{x:1362.375,y:556.85}},{t:this.shape_591},{t:this.shape_590},{t:this.shape_589},{t:this.shape_588,p:{x:1462.175,y:552.025}},{t:this.shape_587,p:{x:1479.066,y:556.87}},{t:this.shape_586},{t:this.shape_585},{t:this.shape_584},{t:this.shape_583},{t:this.shape_582},{t:this.shape_581},{t:this.shape_580},{t:this.shape_579},{t:this.shape_578},{t:this.shape_577,p:{x:1075.325,y:604.45}},{t:this.shape_576},{t:this.shape_575},{t:this.shape_574},{t:this.shape_573,p:{x:1167.566,y:608.77}},{t:this.shape_572},{t:this.shape_571},{t:this.shape_570},{t:this.shape_569},{t:this.shape_568,p:{x:1297.925,y:603.925}},{t:this.shape_567,p:{x:1317.175,y:608.525}},{t:this.shape_566},{t:this.shape_565},{t:this.shape_564,p:{x:1435.6891,y:608.75}},{t:this.shape_563},{t:this.shape_562,p:{x:1490.075,y:612.825}},{t:this.shape_561},{t:this.shape_560,p:{x:1545.425,y:608.525}},{t:this.shape_559,p:{x:1570.666,y:608.77}},{t:this.shape_558},{t:this.shape_557,p:{x:1647.125,y:608.525}},{t:this.shape_556},{t:this.shape_555,p:{x:963.0391,y:660.65}},{t:this.shape_554,p:{x:990.325,y:660.425}},{t:this.shape_553},{t:this.shape_552},{t:this.shape_551},{t:this.shape_550,p:{x:1077.866,y:660.67}},{t:this.shape_549},{t:this.shape_548,p:{x:1148.725,y:660.65}},{t:this.shape_547,p:{x:1167.925,y:655.825}},{t:this.shape_546,p:{x:1187.175,y:660.425}},{t:this.shape_545},{t:this.shape_544,p:{x:1259.075,y:660.65}},{t:this.shape_543,p:{x:1286.675,y:660.425}},{t:this.shape_542,p:{x:1329,y:660.625}},{t:this.shape_541},{t:this.shape_540},{t:this.shape_539,p:{x:1407.2891,y:660.65}},{t:this.shape_538,p:{x:1434.575,y:660.425}},{t:this.shape_537},{t:this.shape_536},{t:this.shape_535},{t:this.shape_534,p:{x:1522.7891,y:660.65}},{t:this.shape_533,p:{x:1547.216,y:660.67}},{t:this.shape_532,p:{x:1563.15,y:669.425}}]},20).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.shape_756},{t:this.shape_755},{t:this.shape_754},{t:this.shape_753},{t:this.shape_752},{t:this.shape_751},{t:this.shape_750,p:{x:305.166,y:753.42}},{t:this.shape_749},{t:this.shape_748,p:{x:350.875,y:748.575}},{t:this.shape_747},{t:this.shape_746},{t:this.shape_745},{t:this.shape_626,p:{x:464.675,y:749.325}},{t:this.shape_625,p:{x:489.8,y:758.375}},{t:this.shape_744},{t:this.shape_743},{t:this.shape_742},{t:this.shape_741},{t:this.shape_740},{t:this.shape_739},{t:this.shape_738},{t:this.shape_737},{t:this.shape_736},{t:this.shape_735},{t:this.shape_734},{t:this.shape_733,p:{x:847.15,y:749.1}},{t:this.shape_732},{t:this.shape_731,p:{x:894.625,y:748.575}},{t:this.shape_730,p:{x:911.516,y:753.42}},{t:this.shape_729,p:{x:952.675,y:748.575}},{t:this.shape_728,p:{x:969.566,y:753.42}},{t:this.shape_727},{t:this.shape_632,p:{x:1067.816,y:753.42}},{t:this.shape_726},{t:this.shape_725},{t:this.shape_633,p:{x:1138.975,y:753.175}},{t:this.shape_724},{t:this.shape_608,p:{x:1208.025,y:749.1}},{t:this.shape_723,p:{x:1218.875,y:748.575}},{t:this.shape_722},{t:this.shape_613,p:{x:1265.825,y:753.175}},{t:this.shape_721},{t:this.shape_720},{t:this.shape_719,p:{x:1362,y:753.375}},{t:this.shape_718},{t:this.shape_717},{t:this.shape_716},{t:this.shape_715},{t:this.shape_714},{t:this.shape_713},{t:this.shape_616,p:{x:1554.916,y:753.42}},{t:this.shape_712},{t:this.shape_711},{t:this.shape_710},{t:this.shape_709},{t:this.shape_708},{t:this.shape_707},{t:this.shape_706},{t:this.shape_705,p:{x:378.175,y:801}},{t:this.shape_704},{t:this.shape_703},{t:this.shape_702},{t:this.shape_577,p:{x:459.925,y:801}},{t:this.shape_701},{t:this.shape_700},{t:this.shape_699},{t:this.shape_698},{t:this.shape_697},{t:this.shape_696},{t:this.shape_695,p:{x:668.675,y:800.475}},{t:this.shape_694},{t:this.shape_693},{t:this.shape_567,p:{x:773.825,y:805.075}},{t:this.shape_692},{t:this.shape_691},{t:this.shape_690},{t:this.shape_598,p:{x:861.366,y:805.32}},{t:this.shape_689},{t:this.shape_688},{t:this.shape_630,p:{x:957.925,y:800.475}},{t:this.shape_560,p:{x:977.175,y:805.075}},{t:this.shape_609,p:{x:996.375,y:800.475}},{t:this.shape_557,p:{x:1015.625,y:805.075}},{t:this.shape_687},{t:this.shape_606,p:{x:1103.175,y:800.475}},{t:this.shape_554,p:{x:1122.425,y:805.075}},{t:this.shape_686},{t:this.shape_685},{t:this.shape_684},{t:this.shape_683},{t:this.shape_682},{t:this.shape_546,p:{x:1346.675,y:805.075}},{t:this.shape_681},{t:this.shape_599,p:{x:1417.025,y:800.475}},{t:this.shape_680},{t:this.shape_587,p:{x:1452.966,y:805.32}},{t:this.shape_573,p:{x:1518.816,y:805.32}},{t:this.shape_679},{t:this.shape_678},{t:this.shape_588,p:{x:1579.525,y:800.475}},{t:this.shape_677},{t:this.shape_676},{t:this.shape_559,p:{x:1651.716,y:805.32}},{t:this.shape_675},{t:this.shape_631,p:{x:296.225,y:861.275}},{t:this.shape_605,p:{x:324.625,y:861.275}},{t:this.shape_674},{t:this.shape_673},{t:this.shape_672},{t:this.shape_671},{t:this.shape_543,p:{x:447.975,y:856.975}},{t:this.shape_670},{t:this.shape_669},{t:this.shape_668},{t:this.shape_667},{t:this.shape_607,p:{x:588.725,y:852.9}},{t:this.shape_562,p:{x:608.725,y:861.275}},{t:this.shape_550,p:{x:633.566,y:857.22}},{t:this.shape_666},{t:this.shape_665},{t:this.shape_568,p:{x:712.275,y:852.375}},{t:this.shape_664},{t:this.shape_663},{t:this.shape_662},{t:this.shape_661},{t:this.shape_660},{t:this.shape_659},{t:this.shape_658},{t:this.shape_538,p:{x:957.175,y:856.975}},{t:this.shape_657},{t:this.shape_615,p:{x:1020.075,y:856.975}},{t:this.shape_547,p:{x:1047.725,y:852.375}},{t:this.shape_656},{t:this.shape_533,p:{x:1091.016,y:857.22}},{t:this.shape_655}]},10).to({state:[{t:this.shape_853},{t:this.instance_13},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.shape_852},{t:this.shape_851},{t:this.shape_850},{t:this.shape_849},{t:this.shape_848},{t:this.shape_847},{t:this.shape_733,p:{x:855.25,y:523.75}},{t:this.shape_846},{t:this.shape_845},{t:this.shape_750,p:{x:919.616,y:528.07}},{t:this.shape_844},{t:this.shape_730,p:{x:1002.966,y:528.07}},{t:this.shape_843},{t:this.shape_597,p:{x:1150.875,y:528.05}},{t:this.shape_842},{t:this.shape_841},{t:this.shape_840},{t:this.shape_719,p:{x:1245,y:528.025}},{t:this.shape_592,p:{x:1270.825,y:528.05}},{t:this.shape_839},{t:this.shape_838},{t:this.shape_837},{t:this.shape_836},{t:this.shape_835},{t:this.shape_728,p:{x:1457.266,y:528.07}},{t:this.shape_748,p:{x:1474.575,y:523.225}},{t:this.shape_834},{t:this.shape_557,p:{x:1522.225,y:527.825}},{t:this.shape_833},{t:this.shape_832},{t:this.shape_594,p:{x:1637.5,y:528}},{t:this.shape_831},{t:this.shape_731,p:{x:1729.525,y:523.225}},{t:this.shape_830},{t:this.shape_829},{t:this.shape_828},{t:this.shape_827},{t:this.shape_826},{t:this.shape_825},{t:this.shape_824},{t:this.shape_823},{t:this.shape_822},{t:this.shape_821},{t:this.shape_820},{t:this.shape_819},{t:this.shape_818},{t:this.shape_817},{t:this.shape_729,p:{x:1166.825,y:575.125}},{t:this.shape_816},{t:this.shape_815},{t:this.shape_814},{t:this.shape_813},{t:this.shape_632,p:{x:1309.516,y:579.97}},{t:this.shape_723,p:{x:1326.825,y:575.125}},{t:this.shape_812},{t:this.shape_554,p:{x:1374.475,y:579.725}},{t:this.shape_811},{t:this.shape_810},{t:this.shape_615,p:{x:1500.875,y:579.725}},{t:this.shape_631,p:{x:1537.675,y:584.025}},{t:this.shape_809},{t:this.shape_808},{t:this.shape_695,p:{x:1601.175,y:575.125}},{t:this.shape_807},{t:this.shape_630,p:{x:1630.225,y:575.125}},{t:this.shape_806},{t:this.shape_546,p:{x:1677.175,y:579.725}},{t:this.shape_532,p:{x:1696.55,y:588.725}},{t:this.shape_805},{t:this.shape_804},{t:this.shape_803},{t:this.shape_802},{t:this.shape_801},{t:this.shape_705,p:{x:907.725,y:627.55}},{t:this.shape_555,p:{x:926.1391,y:631.85}},{t:this.shape_800},{t:this.shape_799},{t:this.shape_548,p:{x:1030.175,y:631.85}},{t:this.shape_605,p:{x:1058.525,y:635.925}},{t:this.shape_562,p:{x:1086.925,y:635.925}},{t:this.shape_539,p:{x:1114.1891,y:631.85}},{t:this.shape_798},{t:this.shape_797},{t:this.shape_796},{t:this.shape_795},{t:this.shape_609,p:{x:1247.075,y:627.025}},{t:this.shape_794},{t:this.shape_793},{t:this.shape_606,p:{x:1327.975,y:627.025}},{t:this.shape_616,p:{x:1344.866,y:631.87}},{t:this.shape_792},{t:this.shape_791},{t:this.shape_790},{t:this.shape_789},{t:this.shape_626,p:{x:1507.175,y:627.775}},{t:this.shape_599,p:{x:1526.425,y:627.025}},{t:this.shape_788},{t:this.shape_787},{t:this.shape_786},{t:this.shape_785},{t:this.shape_784},{t:this.shape_577,p:{x:1685.675,y:627.55}},{t:this.shape_544,p:{x:1704.575,y:631.85}},{t:this.shape_783},{t:this.shape_534,p:{x:1753.4891,y:631.85}},{t:this.shape_598,p:{x:1777.916,y:631.87}},{t:this.shape_782},{t:this.shape_781},{t:this.shape_587,p:{x:895.066,y:683.77}},{t:this.shape_780},{t:this.shape_588,p:{x:939.975,y:678.925}},{t:this.shape_779},{t:this.shape_543,p:{x:986.925,y:683.525}},{t:this.shape_778},{t:this.shape_538,p:{x:1073.825,y:683.525}},{t:this.shape_777},{t:this.shape_776},{t:this.shape_608,p:{x:1180.075,y:679.45}},{t:this.shape_775},{t:this.shape_542,p:{x:1236.75,y:683.725}},{t:this.shape_774},{t:this.shape_573,p:{x:1286.516,y:683.77}},{t:this.shape_559,p:{x:1345.366,y:683.77}},{t:this.shape_773},{t:this.shape_772},{t:this.shape_771},{t:this.shape_550,p:{x:1462.916,y:683.77}},{t:this.shape_770},{t:this.shape_769},{t:this.shape_768},{t:this.shape_767},{t:this.shape_568,p:{x:1637.775,y:678.925}},{t:this.shape_533,p:{x:1654.666,y:683.77}},{t:this.shape_766},{t:this.shape_765},{t:this.shape_764},{t:this.shape_607,p:{x:1785.525,y:679.45}},{t:this.shape_763},{t:this.shape_762},{t:this.shape_761},{t:this.shape_547,p:{x:908.075,y:730.825}},{t:this.shape_760},{t:this.shape_759},{t:this.shape_758},{t:this.shape_564,p:{x:999.6391,y:735.65}},{t:this.shape_757}]},10).to({state:[]},10).to({state:[]},26).wait(4));

	// illustration
	this.text = new cjs.Text("The theme of the artwork is culture Malaysia. The girl sit in front is wearing batik cloth, and beside her is the Malaysia traditional food, nasi lemak. The food container and the umbrella which is represnet baba nyonya.", "40px 'London Bridge SemBd'", "#666666");
	this.text.lineHeight = 54;
	this.text.lineWidth = 870;
	this.text.parent = this;
	this.text.setTransform(678.15,415.65);

	this.text_1 = new cjs.Text("Title: Culture", "67px 'Haettenschweiler'", "#F06D90");
	this.text_1.lineHeight = 72;
	this.text_1.lineWidth = 378;
	this.text_1.parent = this;
	this.text_1.setTransform(678.15,303.05);

	this.instance_17 = new lib.OrangeWhiteGradientCreativePortfolioPresentation7();
	this.instance_17.setTransform(45,51);

	this.instance_18 = new lib.OrangeWhiteGradientCreativePortfolioPresentation5();
	this.instance_18.setTransform(129,232,0.6391,0.6391);

	this.instance_19 = new lib.OrangeWhiteGradientCreativePortfolioPresentation7();
	this.instance_19.setTransform(1893,1034,1,1,180);

	this.shape_854 = new cjs.Shape();
	this.shape_854.graphics.f().s("#FFFFFF").ss(1,1,1).p("Ap9p9IT7AAIAAT7Iz7AAg");
	this.shape_854.setTransform(1557.7,924.65);

	this.shape_855 = new cjs.Shape();
	this.shape_855.graphics.f("#FFFFFF").s().p("Ap9J9IAAz5IT6AAIAAT5g");
	this.shape_855.setTransform(1557.7,924.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_855},{t:this.shape_854},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.text_1},{t:this.text}]},50).to({state:[]},10).wait(20));

	// animatic
	this.shape_856 = new cjs.Shape();
	this.shape_856.graphics.f("#666666").s().p("AgMANQgFgEAAgJQAAgHAFgGQAFgEAHAAQAIAAAFAEQAFAGAAAHQAAAJgFAEQgFAGgIgBQgHABgFgGg");
	this.shape_856.setTransform(1343.475,744.25);

	this.shape_857 = new cjs.Shape();
	this.shape_857.graphics.f("#666666").s().p("Ag5BoIgOgEIAJgbIAHACIAGAAQAHAAAGgEQAGgEAEgIIADgGIADgIIADgGIhCiQIAkAAIAvBpIAwhpIAkAAIhSCyQgHAQgMAIQgMAJgPAAIgNgCg");
	this.shape_857.setTransform(1327.625,741.7);

	this.shape_858 = new cjs.Shape();
	this.shape_858.graphics.f("#666666").s().p("AgpBFQgNgHgJgOQgJgOgBgZIAAhSIAiAAIAABPQAAAQAFAJQAFAJAIAEQAIAEAKgBQAUAAALgLQAKgKACgWIAAhNIAiAAIAACQIgiAAIAAgZQgEAHgGAGQgHAGgLAFQgKAEgOAAQgPAAgOgFg");
	this.shape_858.setTransform(1306.275,738.5);

	this.shape_859 = new cjs.Shape();
	this.shape_859.graphics.f("#666666").s().p("AgRBjQgLgFgGgGQgHgGgDgHIAAAZIgiAAIAAjKIAiAAIAABRQADgHAHgGQAHgFALgEQALgEANgBQAWABAQAJQAQAKAJAQQAIARAAAXQAAAXgJAQQgJASgPAIQgQAKgWAAQgOAAgLgEgAgegLQgMAKgCAUIAAARQACAUAMAKQAMALASgBQAWAAAMgMQAMgNAAgXQAAgYgMgMQgMgNgWAAQgSAAgMAKg");
	this.shape_859.setTransform(1284.625,735.6);

	this.shape_860 = new cjs.Shape();
	this.shape_860.graphics.f("#666666").s().p("AgpBDQgRgKgKgRQgKgRAAgXQAAgWAKgRQAKgRARgJQASgKAXAAQAYAAASAKQARAJAKARQAKARAAAWQAAAXgKARQgKARgRAKQgSAJgYAAQgXAAgSgJgAgighQgMAMgBAVQABAVAMANQANAMAVAAQAWAAANgMQAMgNABgVQgBgVgMgMQgNgMgWgBQgVABgNAMg");
	this.shape_860.setTransform(1804.625,698.65);

	this.shape_861 = new cjs.Shape();
	this.shape_861.graphics.f("#666666").s().p("AgJBbQgNgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAEAIQAGAJANABIAMgCIAKgEIAKAYQgHAFgIADQgJACgLAAQgQAAgLgGg");
	this.shape_861.setTransform(1787,696.525);

	this.shape_862 = new cjs.Shape();
	this.shape_862.graphics.f("#666666").s().p("AgsBdQgQgJgJgRQgJgRAAgWQAAgXAIgRQAJgQAQgKQAQgJAWgBQANABALAEQALADAHAHQAHAFADAHIAAhRIAiAAIAADKIgiAAIAAgYQgDAGgHAHQgGAFgLAFQgLAEgOAAQgVAAgQgKgAghgIQgMALAAAZQAAAXAMANQAMAMAVAAQAUAAAMgKQAMgLABgTIAAgRQgCgTgLgKQgMgLgUAAQgVAAgMANg");
	this.shape_862.setTransform(1751.625,695.9);

	this.shape_863 = new cjs.Shape();
	this.shape_863.graphics.f("#666666").s().p("AgmBDQgSgKgKgRQgKgRAAgXQAAgWAKgRQAKgRASgJQARgKAXAAQATAAAOAHQAPAHAJAMQAKALAEAPQAFAOgCAPIh2AAQACAVANAKQANALAUAAQANAAALgFQALgFAFgIIAWASQgLANgQAIQgRAHgVAAQgXAAgSgJgAAtgPQgEgOgLgIQgLgIgQgBQgQAAgMAIQgMAJgEAOIBWAAIAAAAg");
	this.shape_863.setTransform(1730.6188,698.65);

	this.shape_864 = new cjs.Shape();
	this.shape_864.graphics.f("#666666").s().p("AgeBnQgLgDgIgEQgJgEgEgEIAPgWQAGAEAKAEQAKAEAPABQAHAAAJgCQAJgCAIgFQAIgFAFgKQAFgJAAgPIAAgMQgDAHgHAGQgHAGgLAEQgLADgNABQgXgBgPgJQgQgJgJgRQgIgQAAgXQAAgXAJgRQAIgRAQgJQAQgKAWAAQAOAAALAFQALAEAGAGQAHAGADAHIAAgZIAiAAIAACBQAAAWgHAPQgHAPgMAJQgLAJgPAFQgPAEgPAAQgPAAgMgDgAAAhOQgVAAgMAMQgMANgBAYQABAXAMAMQAMANAVAAQATAAAMgKQAMgJACgVIAAgQQgCgVgMgKQgLgKgTAAIgBAAg");
	this.shape_864.setTransform(1708.725,701.675);

	this.shape_865 = new cjs.Shape();
	this.shape_865.graphics.f("#666666").s().p("AAoBKIAAhPQAAgQgFgJQgFgJgJgEQgHgEgKAAQgUAAgLAMQgLALAAAVIAABNIgiAAIgBiQIAjAAIAAAYQACgGAIgGQAGgHALgDQAKgFAOAAQAPAAAOAFQAOAGAIAOQAKAOAAAaIAABSg");
	this.shape_865.setTransform(1687.1,698.5);

	this.shape_866 = new cjs.Shape();
	this.shape_866.graphics.f("#666666").s().p("AgpBDQgRgKgKgRQgKgRAAgXQAAgWAKgRQAKgRARgJQASgKAXAAQAYAAASAKQARAJAKARQAKARAAAWQAAAXgKARQgKARgRAKQgSAJgYAAQgXAAgSgJgAgighQgMAMgBAVQABAVAMANQANAMAVAAQAWAAANgMQAMgNABgVQgBgVgMgMQgNgMgWgBQgVABgNAMg");
	this.shape_866.setTransform(1665.475,698.65);

	this.shape_867 = new cjs.Shape();
	this.shape_867.graphics.f("#666666").s().p("AgQBlIAAjJIAhAAIAADJg");
	this.shape_867.setTransform(1649.725,695.75);

	this.shape_868 = new cjs.Shape();
	this.shape_868.graphics.f("#666666").s().p("AgmBDQgSgKgKgRQgKgRAAgXQAAgWAKgRQAKgRASgJQARgKAXAAQATAAAOAHQAPAHAJAMQAKALAEAPQAFAOgCAPIh2AAQACAVANAKQANALAUAAQANAAALgFQALgFAFgIIAWASQgLANgQAIQgRAHgVAAQgXAAgSgJgAAtgPQgEgOgLgIQgLgIgQgBQgQAAgMAIQgMAJgEAOIBWAAIAAAAg");
	this.shape_868.setTransform(1618.2188,698.65);

	this.shape_869 = new cjs.Shape();
	this.shape_869.graphics.f("#666666").s().p("AAoBlIAAhQQAAgPgFgIQgFgKgJgEQgIgDgJAAQgUAAgLAMQgLALgBAVIAABMIgiAAIAAjJIAiAAIAABSQADgGAHgGQAHgHAKgEQALgEAOAAQAPAAANAFQAOAGAJAOQAKAOAAAYIAABTg");
	this.shape_869.setTransform(1596.875,695.75);

	this.shape_870 = new cjs.Shape();
	this.shape_870.graphics.f("#666666").s().p("AggBIQgSgFgRgJIAMgaQAOAHAOAFQAPAFAOAAQAMAAAIgEQAIgDABgHQAAgIgHgDQgHgEgMgDIgVgFQgNgEgLgGQgMgGgHgJQgHgLACgOQACgOAHgHQAIgJAMgEQAMgDAPAAIAZABQAMABALADQALAEANAHIgKAbQgNgIgNgFQgOgEgOAAQgMAAgHADQgIAEgBAGQAAAIAHADQAHAEALADIAUAGQANADANAGQAMAGAHAKQAHAJgBAQQgDAOgIAJQgJAIgOAEQgNADgQABQgTgBgSgEg");
	this.shape_870.setTransform(1576.5875,698.65);

	this.shape_871 = new cjs.Shape();
	this.shape_871.graphics.f("#666666").s().p("AggBIQgSgFgRgJIAMgaQAOAHAOAFQAPAFAOAAQAMAAAIgEQAIgDABgHQAAgIgHgDQgHgEgMgDIgVgFQgNgEgLgGQgMgGgHgJQgHgLACgOQACgOAHgHQAIgJAMgEQAMgDAPAAIAZABQAMABALADQALAEANAHIgKAbQgNgIgNgFQgOgEgOAAQgMAAgHADQgIAEgBAGQAAAIAHADQAHAEALADIAUAGQANADANAGQAMAGAHAKQAHAJgBAQQgDAOgIAJQgJAIgOAEQgNADgQABQgTgBgSgEg");
	this.shape_871.setTransform(1540.3375,698.65);

	this.shape_872 = new cjs.Shape();
	this.shape_872.graphics.f("#666666").s().p("AgeBnQgLgDgIgEQgJgEgEgEIAPgWQAGAEAKAEQAKAEAPABQAHAAAJgCQAJgCAIgFQAIgFAFgKQAFgJAAgPIAAgMQgDAHgHAGQgHAGgLAEQgLADgNABQgXgBgPgJQgQgJgJgRQgIgQAAgXQAAgXAJgRQAIgRAQgJQAQgKAWAAQAOAAALAFQALAEAGAGQAHAGADAHIAAgZIAiAAIAACBQAAAWgHAPQgHAPgMAJQgLAJgPAFQgPAEgPAAQgPAAgMgDgAAAhOQgVAAgMAMQgMANgBAYQABAXAMAMQAMANAVAAQATAAAMgKQAMgJACgVIAAgQQgCgVgMgKQgLgKgSAAIgCAAg");
	this.shape_872.setTransform(1519.775,701.675);

	this.shape_873 = new cjs.Shape();
	this.shape_873.graphics.f("#666666").s().p("AAoBKIAAhPQAAgQgFgJQgFgJgJgEQgIgEgJAAQgUAAgKAMQgMALgBAVIAABNIgiAAIAAiQIAiAAIAAAYQADgGAHgGQAHgHAKgDQALgFAOAAQAPAAANAFQAOAGAKAOQAJAOAAAaIAABSg");
	this.shape_873.setTransform(1498.15,698.5);

	this.shape_874 = new cjs.Shape();
	this.shape_874.graphics.f("#666666").s().p("AgQBpIgBiQIAiAAIAACQgAgOhFQgGgFABgJQgBgKAGgGQAGgFAIAAQAKAAAFAFQAGAGgBAKQABAJgGAFQgFAGgKAAQgIAAgGgGg");
	this.shape_874.setTransform(1482.25,695.4);

	this.shape_875 = new cjs.Shape();
	this.shape_875.graphics.f("#666666").s().p("AAoBlIAAhQQAAgPgFgIQgFgKgJgEQgIgDgJAAQgUAAgLAMQgLALgBAVIAABMIgiAAIAAjJIAiAAIAABSQADgGAHgGQAHgHAKgEQALgEAOAAQAPAAANAFQAOAGAJAOQAKAOAAAYIAABTg");
	this.shape_875.setTransform(1466.325,695.75);

	this.shape_876 = new cjs.Shape();
	this.shape_876.graphics.f("#666666").s().p("AgKBbQgMgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAFAIQAFAJAOABIALgCIAKgEIAKAYQgGAFgJADQgJACgLAAQgQAAgMgGg");
	this.shape_876.setTransform(1447.9,696.525);

	this.shape_877 = new cjs.Shape();
	this.shape_877.graphics.f("#666666").s().p("Ag5BoIgOgEIAJgbIAHACIAGABQAHgBAGgEQAGgEAEgIIADgGIADgIIADgGIhCiQIAkAAIAvBpIAwhpIAkAAIhSCyQgHAQgMAIQgMAJgPAAIgNgCg");
	this.shape_877.setTransform(1413.275,702);

	this.shape_878 = new cjs.Shape();
	this.shape_878.graphics.f("#666666").s().p("AgpBJIAAiQIAiAAIAAAYQADgGAFgFQAHgGAKgEQAJgDAPgBIAAAcQgWAAgNAJQgMAJgCAXIAABMg");
	this.shape_878.setTransform(1395.85,698.625);

	this.shape_879 = new cjs.Shape();
	this.shape_879.graphics.f("#666666").s().p("AgmBDQgSgKgKgRQgKgRAAgXQAAgWAKgRQAKgRASgJQARgKAXAAQATAAAOAHQAPAHAJAMQAKALAEAPQAFAOgCAPIh2AAQACAVANAKQANALAUAAQANAAALgFQALgFAFgIIAWASQgLANgQAIQgRAHgVAAQgXAAgSgJgAAtgPQgEgOgLgIQgLgIgQgBQgQAAgMAIQgMAJgEAOIBWAAIAAAAg");
	this.shape_879.setTransform(1377.6688,698.65);

	this.shape_880 = new cjs.Shape();
	this.shape_880.graphics.f("#666666").s().p("AgRBIIhCiQIAkAAIAvBqIAwhqIAkAAIhCCQg");
	this.shape_880.setTransform(1358.275,698.65);

	this.shape_881 = new cjs.Shape();
	this.shape_881.graphics.f("#666666").s().p("AgmBDQgSgKgKgRQgKgRAAgXQAAgWAKgRQAKgRASgJQARgKAXAAQATAAAOAHQAPAHAJAMQAKALAEAPQAFAOgCAPIh2AAQACAVANAKQANALAUAAQANAAALgFQALgFAFgIIAWASQgLANgQAIQgRAHgVAAQgXAAgSgJgAAtgPQgEgOgLgIQgLgIgQgBQgQAAgMAIQgMAJgEAOIBWAAIAAAAg");
	this.shape_881.setTransform(1321.3188,698.65);

	this.shape_882 = new cjs.Shape();
	this.shape_882.graphics.f("#666666").s().p("AAoBlIAAhQQAAgPgFgIQgFgKgJgEQgIgDgJAAQgUAAgLAMQgLALgBAVIAABMIgiAAIAAjJIAiAAIAABSQADgGAHgGQAHgHAKgEQALgEAOAAQAPAAANAFQAOAGAJAOQAKAOAAAYIAABTg");
	this.shape_882.setTransform(1299.975,695.75);

	this.shape_883 = new cjs.Shape();
	this.shape_883.graphics.f("#666666").s().p("AgJBbQgNgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAEAIQAHAJAMABIAMgCIAKgEIALAYQgIAFgIADQgJACgKAAQgRAAgLgGg");
	this.shape_883.setTransform(1281.55,696.525);

	this.shape_884 = new cjs.Shape();
	this.shape_884.graphics.f("#666666").s().p("AgpBDQgRgKgKgRQgKgRAAgXQAAgWAKgRQAKgRARgJQASgKAXAAQAYAAASAKQARAJAKARQAKARAAAWQAAAXgKARQgKARgRAKQgSAJgYAAQgXAAgSgJgAgighQgMAMgBAVQABAVAMANQANAMAVAAQAWAAANgMQAMgNABgVQgBgVgMgMQgNgMgWgBQgVABgNAMg");
	this.shape_884.setTransform(1804.625,658.95);

	this.shape_885 = new cjs.Shape();
	this.shape_885.graphics.f("#666666").s().p("AgJBbQgNgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAEAIQAGAJANABIAMgCIAKgEIAKAYQgHAFgIADQgJACgLAAQgQAAgLgGg");
	this.shape_885.setTransform(1787,656.825);

	this.shape_886 = new cjs.Shape();
	this.shape_886.graphics.f("#666666").s().p("AAoBKIAAhPQAAgQgFgJQgFgJgJgEQgIgDgJgBQgUAAgKAMQgMALgBAVIAABNIghAAIgBiQIAiAAIAAAYQAEgGAGgGQAHgGAKgEQAMgFANAAQAPAAANAGQAOAFAKAOQAJAPAAAYIAABTg");
	this.shape_886.setTransform(1768.25,658.8);

	this.shape_887 = new cjs.Shape();
	this.shape_887.graphics.f("#666666").s().p("AgQBpIgBiQIAiAAIAACQgAgOhFQgGgFABgJQgBgKAGgGQAGgFAIAAQAKAAAFAFQAGAGgBAKQABAJgGAFQgFAGgKAAQgIAAgGgGg");
	this.shape_887.setTransform(1752.35,655.7);

	this.shape_888 = new cjs.Shape();
	this.shape_888.graphics.f("#666666").s().p("AggBIQgSgFgRgJIAMgaQAOAHAOAFQAPAFAOAAQAMAAAIgEQAIgDABgHQAAgIgHgDQgHgFgMgCIgVgFQgNgEgLgGQgMgGgHgJQgHgLACgOQACgNAHgJQAIgIAMgEQAMgDAPAAIAZABQAMABALADQALAEANAGIgKAbQgNgHgNgFQgOgEgOAAQgMAAgHADQgIAEgBAGQAAAIAHADQAHAEALADIAUAGQANADANAGQAMAGAHAKQAHAJgBAQQgDAOgIAJQgJAIgOAEQgNAEgQAAQgTAAgSgFg");
	this.shape_888.setTransform(1707.6375,658.95);

	this.shape_889 = new cjs.Shape();
	this.shape_889.graphics.f("#666666").s().p("AAoBKIAAhPQAAgQgFgJQgFgJgIgEQgJgDgJgBQgUAAgLAMQgKALgCAVIAABNIgiAAIAAiQIAiAAIAAAYQADgGAHgGQAHgGAKgEQALgFAOAAQAPAAANAGQAOAFAKAOQAJAPAAAYIAABTg");
	this.shape_889.setTransform(1687.6,658.8);

	this.shape_890 = new cjs.Shape();
	this.shape_890.graphics.f("#666666").s().p("AgoBJIAAiQIAiAAIAAAYQACgGAGgFQAGgGAJgEQAKgDAOgBIAAAcQgVAAgNAJQgMAJgBAXIAABMg");
	this.shape_890.setTransform(1669.95,658.925);

	this.shape_891 = new cjs.Shape();
	this.shape_891.graphics.f("#666666").s().p("AgpBEQgNgGgJgOQgJgNgBgZIAAhTIAiAAIAABPQAAAQAFAJQAFAJAIAEQAIADAKAAQAUABALgLQAKgMACgVIAAhNIAiAAIAACQIgiAAIAAgZQgEAHgGAGQgHAGgLAFQgKAEgOAAQgPAAgOgGg");
	this.shape_891.setTransform(1651.575,659.1);

	this.shape_892 = new cjs.Shape();
	this.shape_892.graphics.f("#666666").s().p("AgJBbQgNgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAEAIQAGAJANABIAMgCIAKgEIAKAYQgHAFgIADQgJACgLAAQgQAAgLgGg");
	this.shape_892.setTransform(1634,656.825);

	this.shape_893 = new cjs.Shape();
	this.shape_893.graphics.f("#666666").s().p("AgmBDQgSgKgKgRQgKgRAAgXQAAgWAKgRQAKgRASgJQARgKAXAAQATAAAOAHQAPAHAJAMQAKALAEAPQAFAOgCAPIh2AAQACAVANAKQANALAUAAQANAAALgFQALgFAFgIIAWARQgLAOgQAIQgRAHgVAAQgXAAgSgJgAAtgPQgEgNgLgJQgLgIgQgBQgQAAgMAJQgMAHgEAPIBWAAIAAAAg");
	this.shape_893.setTransform(1585.6688,658.95);

	this.shape_894 = new cjs.Shape();
	this.shape_894.graphics.f("#666666").s().p("AAoBlIAAhQQAAgPgFgIQgFgKgJgEQgIgDgJAAQgUAAgLAMQgLAKgBAWIAABMIgiAAIAAjJIAiAAIAABSQADgGAHgHQAHgGAKgEQALgFAOABQAPgBANAGQAOAGAJAOQAKAOAAAYIAABTg");
	this.shape_894.setTransform(1564.325,656.05);

	this.shape_895 = new cjs.Shape();
	this.shape_895.graphics.f("#666666").s().p("AggBIQgSgFgRgJIAMgaQAOAHAOAFQAPAFAOAAQAMAAAIgEQAIgDABgHQAAgIgHgDQgHgFgMgCIgVgFQgNgEgLgGQgMgGgHgJQgHgLACgOQACgNAHgJQAIgIAMgEQAMgDAPAAIAZABQAMABALADQALAEANAGIgKAbQgNgHgNgFQgOgEgOAAQgMAAgHADQgIAEgBAGQAAAIAHADQAHAEALADIAUAGQANADANAGQAMAGAHAKQAHAJgBAQQgDAOgIAJQgJAIgOAEQgNAEgQAAQgTAAgSgFg");
	this.shape_895.setTransform(1544.0375,658.95);

	this.shape_896 = new cjs.Shape();
	this.shape_896.graphics.f("#666666").s().p("AgQBlIAAjJIAhAAIAADJg");
	this.shape_896.setTransform(1499.025,656.05);

	this.shape_897 = new cjs.Shape();
	this.shape_897.graphics.f("#666666").s().p("AgQBpIAAiQIAhAAIAACQgAgOhFQgGgFAAgJQAAgKAGgGQAFgFAJAAQAJAAAGAFQAFAGAAAKQAAAJgFAFQgGAGgJAAQgJAAgFgGg");
	this.shape_897.setTransform(1488.8,655.7);

	this.shape_898 = new cjs.Shape();
	this.shape_898.graphics.f("#666666").s().p("AgKBbQgMgHgHgNQgHgNAAgUIAAg8IgQAAIAAgcIAQAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAFAIQAFAJANABIALgCIALgEIALAYQgIAFgIADQgJACgKAAQgRAAgMgGg");
	this.shape_898.setTransform(1476.65,656.825);

	this.shape_899 = new cjs.Shape();
	this.shape_899.graphics.f("#666666").s().p("AAoBKIAAhPQAAgQgFgJQgFgJgIgEQgJgDgJgBQgUAAgLAMQgLALgBAVIAABNIgiAAIAAiQIAiAAIAAAYQADgGAHgGQAHgGALgEQAKgFAOAAQAPAAANAGQAPAFAIAOQAKAPAAAYIAABTg");
	this.shape_899.setTransform(1457.9,658.8);

	this.shape_900 = new cjs.Shape();
	this.shape_900.graphics.f("#666666").s().p("AgpBEQgNgGgJgOQgJgNgBgZIAAhTIAiAAIAABPQAAAQAFAJQAFAJAIAEQAIADAKAAQAUABALgLQAKgMACgVIAAhNIAiAAIAACQIgiAAIAAgZQgEAHgGAGQgHAGgLAFQgKAEgOAAQgPAAgOgGg");
	this.shape_900.setTransform(1436.325,659.1);

	this.shape_901 = new cjs.Shape();
	this.shape_901.graphics.f("#666666").s().p("AgkBoIAAh0IgRAAIABgcIAQAAIAAgHQABgSAHgNQAHgMAMgHQALgGAQgBQALABAJACQAJADAHAEIgLAZIgJgEQgEgCgGAAQgOAAgHAHQgFAIAAANIAAAHIAqAAIAAAcIgqAAIAAB0g");
	this.shape_901.setTransform(1388.525,655.75);

	this.shape_902 = new cjs.Shape();
	this.shape_902.graphics.f("#666666").s().p("AgQBlIAAjJIAhAAIAADJg");
	this.shape_902.setTransform(1375.525,656.05);

	this.shape_903 = new cjs.Shape();
	this.shape_903.graphics.f("#666666").s().p("AgmBDQgSgKgKgRQgKgRAAgXQAAgWAKgRQAKgRASgJQARgKAXAAQATAAAOAHQAPAHAJAMQAKALAEAPQAFAOgCAPIh2AAQACAVANAKQANALAUAAQANAAALgFQALgFAFgIIAWARQgLAOgQAIQgRAHgVAAQgXAAgSgJgAAtgPQgEgNgLgJQgLgIgQgBQgQAAgMAJQgMAHgEAPIBWAAIAAAAg");
	this.shape_903.setTransform(1359.8188,658.95);

	this.shape_904 = new cjs.Shape();
	this.shape_904.graphics.f("#666666").s().p("AggBIQgSgFgRgJIAMgaQAOAHAOAFQAPAFAOAAQAMAAAIgEQAIgDABgHQAAgIgHgDQgHgFgMgCIgVgFQgNgEgLgGQgMgGgHgJQgHgLACgOQACgNAHgJQAIgIAMgEQAMgDAPAAIAZABQAMABALADQALAEANAGIgKAbQgNgHgNgFQgOgEgOAAQgMAAgHADQgIAEgBAGQAAAIAHADQAHAEALADIAUAGQANADANAGQAMAGAHAKQAHAJgBAQQgDAOgIAJQgJAIgOAEQgNAEgQAAQgTAAgSgFg");
	this.shape_904.setTransform(1340.0375,658.95);

	this.shape_905 = new cjs.Shape();
	this.shape_905.graphics.f("#666666").s().p("AgpBJIAAiQIAjAAIAAAYQACgGAGgFQAGgGAKgEQAJgDAOgBIAAAcQgVAAgNAJQgMAJgBAXIAABMg");
	this.shape_905.setTransform(1323.65,658.925);

	this.shape_906 = new cjs.Shape();
	this.shape_906.graphics.f("#666666").s().p("AgmBDQgSgKgKgRQgKgRAAgXQAAgWAKgRQAKgRASgJQARgKAXAAQATAAAOAHQAPAHAJAMQAKALAEAPQAFAOgCAPIh2AAQACAVANAKQANALAUAAQANAAALgFQALgFAFgIIAWARQgLAOgQAIQgRAHgVAAQgXAAgSgJgAAtgPQgEgNgLgJQgLgIgQgBQgQAAgMAJQgMAHgEAPIBWAAIAAAAg");
	this.shape_906.setTransform(1305.4688,658.95);

	this.shape_907 = new cjs.Shape();
	this.shape_907.graphics.f("#666666").s().p("AAoBlIAAhQQAAgPgFgIQgFgKgJgEQgIgDgJAAQgUAAgLAMQgLAKgBAWIAABMIgiAAIAAjJIAiAAIAABSQADgGAHgHQAHgGAKgEQALgFAOABQAPgBANAGQAOAGAJAOQAKAOAAAYIAABTg");
	this.shape_907.setTransform(1284.125,656.05);

	this.shape_908 = new cjs.Shape();
	this.shape_908.graphics.f("#666666").s().p("AggBIQgSgFgRgKIAMgZQAOAIAOAEQAPAFAOgBQAMAAAIgDQAIgDABgHQAAgHgHgEQgHgEgMgDIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgOQACgNAHgJQAIgIAMgEQAMgDAPAAIAZABQAMABALADQALADANAHIgKAbQgNgHgNgEQgOgFgOgBQgMABgHAEQgIADgBAGQAAAHAHAEQAHAFALACIAUAGQANADANAGQAMAGAHAJQAHALgBAPQgDAOgIAJQgJAIgOAEQgNAEgQAAQgTAAgSgFg");
	this.shape_908.setTransform(1805.3375,619.25);

	this.shape_909 = new cjs.Shape();
	this.shape_909.graphics.f("#666666").s().p("AgmBCQgSgJgKgRQgKgRAAgXQAAgWAKgRQAKgRASgJQARgKAXAAQATAAAOAHQAPAHAJALQAKAMAEAPQAFAPgCAOIh2AAQACAVANAKQANALAUAAQANAAALgFQALgGAFgHIAWARQgLAOgQAIQgRAHgVAAQgXAAgSgKgAAtgPQgEgNgLgJQgLgIgQAAQgQgBgMAJQgMAHgEAPIBWAAIAAAAg");
	this.shape_909.setTransform(1785.8188,619.25);

	this.shape_910 = new cjs.Shape();
	this.shape_910.graphics.f("#666666").s().p("AggBIQgSgFgRgKIAMgZQAOAIAOAEQAPAFAOgBQAMAAAIgDQAIgDABgHQAAgHgHgEQgHgEgMgDIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgOQACgNAHgJQAIgIAMgEQAMgDAPAAIAZABQAMABALADQALADANAHIgKAbQgNgHgNgEQgOgFgOgBQgMABgHAEQgIADgBAGQAAAHAHAEQAHAFALACIAUAGQANADANAGQAMAGAHAJQAHALgBAPQgDAOgIAJQgJAIgOAEQgNAEgQAAQgTAAgSgFg");
	this.shape_910.setTransform(1766.0375,619.25);

	this.shape_911 = new cjs.Shape();
	this.shape_911.graphics.f("#666666").s().p("AgpBCQgRgJgKgRQgKgRAAgXQAAgWAKgRQAKgRARgJQASgKAXAAQAYAAASAKQARAJAKARQAKARAAAWQAAAXgKARQgKARgRAJQgSAKgYAAQgXAAgSgKgAgighQgMANgBAUQABAVAMANQANAMAVAAQAWAAANgMQAMgNABgVQgBgUgMgNQgNgMgWAAQgVAAgNAMg");
	this.shape_911.setTransform(1746.275,619.25);

	this.shape_912 = new cjs.Shape();
	this.shape_912.graphics.f("#666666").s().p("AgQBlIAAjJIAhAAIAADJg");
	this.shape_912.setTransform(1730.525,616.35);

	this.shape_913 = new cjs.Shape();
	this.shape_913.graphics.f("#666666").s().p("Ag5BpIgOgFIAJgcIAHADIAGABQAHAAAGgFQAGgEAEgIIADgGIADgIIADgGIhCiQIAkAAIAvBpIAwhpIAkAAIhSCxQgHARgMAIQgMAJgPAAIgNgBg");
	this.shape_913.setTransform(1683.475,622.6);

	this.shape_914 = new cjs.Shape();
	this.shape_914.graphics.f("#666666").s().p("AgQBlIAAjJIAhAAIAADJg");
	this.shape_914.setTransform(1668.025,616.35);

	this.shape_915 = new cjs.Shape();
	this.shape_915.graphics.f("#666666").s().p("AApBIIgphnIgoBnIglAAIg4iQIAkAAIApBoIAphoIAfAAIApBoIAqhoIAkAAIg6CQg");
	this.shape_915.setTransform(1647.55,619.25);

	this.shape_916 = new cjs.Shape();
	this.shape_916.graphics.f("#666666").s().p("AgpBCQgRgJgKgRQgKgRAAgXQAAgWAKgRQAKgRARgJQASgKAXAAQAYAAASAKQARAJAKARQAKARAAAWQAAAXgKARQgKARgRAJQgSAKgYAAQgXAAgSgKgAgighQgMANgBAUQABAVAMANQANAMAVAAQAWAAANgMQAMgNABgVQgBgUgMgNQgNgMgWAAQgVAAgNAMg");
	this.shape_916.setTransform(1622.875,619.25);

	this.shape_917 = new cjs.Shape();
	this.shape_917.graphics.f("#666666").s().p("AgQBlIAAjJIAhAAIAADJg");
	this.shape_917.setTransform(1607.125,616.35);

	this.shape_918 = new cjs.Shape();
	this.shape_918.graphics.f("#666666").s().p("AggBIQgSgFgRgKIAMgZQAOAIAOAEQAPAFAOgBQAMAAAIgDQAIgDABgHQAAgHgHgEQgHgEgMgDIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgOQACgNAHgJQAIgIAMgEQAMgDAPAAIAZABQAMABALADQALADANAHIgKAbQgNgHgNgEQgOgFgOgBQgMABgHAEQgIADgBAGQAAAHAHAEQAHAFALACIAUAGQANADANAGQAMAGAHAJQAHALgBAPQgDAOgIAJQgJAIgOAEQgNAEgQAAQgTAAgSgFg");
	this.shape_918.setTransform(1592.5375,619.25);

	this.shape_919 = new cjs.Shape();
	this.shape_919.graphics.f("#666666").s().p("AgsBeQgQgKgJgQQgJgSAAgWQAAgYAIgQQAJgRAQgJQAQgJAWgBQANABALAEQALADAHAHQAHAGADAGIAAhRIAiAAIAADKIgiAAIAAgYQgDAGgHAGQgGAHgLADQgLAFgOAAQgVAAgQgJgAghgIQgMAMAAAYQAAAXAMANQAMAMAVAAQAUAAAMgKQAMgKABgVIAAgQQgCgTgLgKQgMgLgUAAQgVAAgMANg");
	this.shape_919.setTransform(1539.475,616.5);

	this.shape_920 = new cjs.Shape();
	this.shape_920.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgJgEQgHgDgKgBQgUAAgKAMQgLALgBAVIAABNIgiAAIgBiQIAjAAIAAAYQACgGAIgGQAGgGALgEQAKgFAOAAQAPAAAOAGQANAFAJAOQAKAOAAAZIAABTg");
	this.shape_920.setTransform(1518.25,619.1);

	this.shape_921 = new cjs.Shape();
	this.shape_921.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_921.setTransform(1496.825,619.225);

	this.shape_922 = new cjs.Shape();
	this.shape_922.graphics.f("#666666").s().p("Ag5BpIgOgFIAJgcIAHADIAGABQAHAAAGgFQAGgEAEgIIADgGIADgIIADgGIhCiQIAkAAIAvBpIAwhpIAkAAIhSCxQgHARgMAIQgMAJgPAAIgNgBg");
	this.shape_922.setTransform(1444.775,622.6);

	this.shape_923 = new cjs.Shape();
	this.shape_923.graphics.f("#666666").s().p("AgpBCQgRgJgKgRQgKgRAAgXQAAgWAKgRQAKgRARgJQASgKAXAAQAYAAASAKQARAJAKARQAKARAAAWQAAAXgKARQgKARgRAJQgSAKgYAAQgXAAgSgKgAgighQgMANgBAUQABAVAMANQANAMAVAAQAWAAANgMQAMgNABgVQgBgUgMgNQgNgMgWAAQgVAAgNAMg");
	this.shape_923.setTransform(1424.825,619.25);

	this.shape_924 = new cjs.Shape();
	this.shape_924.graphics.f("#666666").s().p("AgJBbQgNgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAEAIQAHAJAMABIAMgCIAKgEIAKAYQgHAFgIADQgJACgLAAQgQAAgLgGg");
	this.shape_924.setTransform(1407.2,617.125);

	this.shape_925 = new cjs.Shape();
	this.shape_925.graphics.f("#666666").s().p("AAoBlIAAhQQAAgPgFgJQgFgIgJgEQgIgEgJAAQgUAAgLAMQgLAKgBAWIAABMIgiAAIAAjJIAiAAIAABSQADgGAHgHQAHgGAKgEQALgFAOABQAPgBANAGQAOAGAJAOQAKAOAAAYIAABTg");
	this.shape_925.setTransform(1356.825,616.35);

	this.shape_926 = new cjs.Shape();
	this.shape_926.graphics.f("#666666").s().p("AggBIQgSgFgRgKIAMgZQAOAIAOAEQAPAFAOgBQAMAAAIgDQAIgDABgHQAAgHgHgEQgHgEgMgDIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgOQACgNAHgJQAIgIAMgEQAMgDAPAAIAZABQAMABALADQALADANAHIgKAbQgNgHgNgEQgOgFgOgBQgMABgHAEQgIADgBAGQAAAHAHAEQAHAFALACIAUAGQANADANAGQAMAGAHAJQAHALgBAPQgDAOgIAJQgJAIgOAEQgNAEgQAAQgTAAgSgFg");
	this.shape_926.setTransform(1336.5375,619.25);

	this.shape_927 = new cjs.Shape();
	this.shape_927.graphics.f("#666666").s().p("AgpBEQgNgFgJgPQgJgNgBgZIAAhTIAiAAIAABPQAAAQAFAJQAFAJAIAEQAIADAKAAQAUABALgLQAKgMACgVIAAhNIAiAAIAACQIgiAAIAAgYQgEAGgGAGQgHAGgLAEQgKAFgOAAQgPAAgOgGg");
	this.shape_927.setTransform(1316.525,619.4);

	this.shape_928 = new cjs.Shape();
	this.shape_928.graphics.f("#666666").s().p("AgQBlIAAjJIAhAAIAADJg");
	this.shape_928.setTransform(1300.575,616.35);

	this.shape_929 = new cjs.Shape();
	this.shape_929.graphics.f("#666666").s().p("AhOBnIAAjKIAiAAIAAAYQADgGAHgGQAGgHALgDQALgFAOAAQAWAAAQAJQAPAKAJAQQAJARAAAYQAAAWgIARQgJARgQAJQgQAJgWAAQgNAAgLgDQgLgFgHgGQgHgFgDgIIAABSgAgehCQgMAKgCAWIAAAQQACAUAMAKQAMAKASAAQAWAAAMgNQAMgMAAgXQAAgYgMgNQgMgNgWAAIgBAAQgSAAgLAKg");
	this.shape_929.setTransform(1284.625,622);

	this.shape_930 = new cjs.Shape();
	this.shape_930.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_930.setTransform(1804.825,579.525);

	this.shape_931 = new cjs.Shape();
	this.shape_931.graphics.f("#666666").s().p("Ag5BpIgOgFIAJgcIAHACIAGACQAHAAAGgFQAGgEAEgIIADgGIADgIIADgGIhCiQIAkAAIAvBpIAwhpIAkAAIhSCxQgHARgMAIQgMAJgPAAIgNgBg");
	this.shape_931.setTransform(1754.425,582.9);

	this.shape_932 = new cjs.Shape();
	this.shape_932.graphics.f("#666666").s().p("AgRBiQgLgEgGgGQgHgGgDgGIAAAYIgiAAIAAjKIAiAAIAABRQADgHAHgFQAHgGALgFQALgDANAAQAWAAAQAJQAQAJAJARQAIARAAAWQAAAYgJARQgJAQgPAKQgQAJgWAAQgOAAgLgFgAgegLQgMAKgCAUIAAAQQACAWAMAKQAMAKASAAQAWAAAMgNQAMgNAAgYQAAgXgMgMQgMgNgWAAQgSAAgMAKg");
	this.shape_932.setTransform(1734.475,576.8);

	this.shape_933 = new cjs.Shape();
	this.shape_933.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgJgEQgIgDgJgBQgUAAgKAMQgMALgBAVIAABNIgiAAIAAiQIAiAAIAAAYQADgGAHgGQAHgGAKgEQALgFAOAAQAPAAANAGQAOAFAKAPQAJANAAAZIAABTg");
	this.shape_933.setTransform(1682.65,579.4);

	this.shape_934 = new cjs.Shape();
	this.shape_934.graphics.f("#666666").s().p("AgQBpIgBiQIAiAAIAACQgAgOhFQgGgFABgKQgBgJAGgFQAGgGAIAAQAKAAAFAGQAGAFgBAJQABAKgGAFQgFAGgKAAQgIAAgGgGg");
	this.shape_934.setTransform(1666.75,576.3);

	this.shape_935 = new cjs.Shape();
	this.shape_935.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgJgEQgIgDgJgBQgUAAgKAMQgMALgBAVIAABNIghAAIgBiQIAiAAIAAAYQADgGAHgGQAHgGAKgEQAMgFANAAQAPAAANAGQAOAFAKAPQAJANAAAZIAABTg");
	this.shape_935.setTransform(1621.1,579.4);

	this.shape_936 = new cjs.Shape();
	this.shape_936.graphics.f("#666666").s().p("AApBIIgphnIgoBnIglAAIg4iPIAkAAIApBnIAphnIAfAAIApBnIAqhnIAkAAIg6CPg");
	this.shape_936.setTransform(1594.65,579.55);

	this.shape_937 = new cjs.Shape();
	this.shape_937.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_937.setTransform(1569.475,579.525);

	this.shape_938 = new cjs.Shape();
	this.shape_938.graphics.f("#666666").s().p("AgpBJIAAiQIAiAAIAAAYQAEgGAEgFQAHgGAJgEQALgDAOgBIAAAcQgWAAgNAJQgMAJgCAXIAABMg");
	this.shape_938.setTransform(1553.1,579.525);

	this.shape_939 = new cjs.Shape();
	this.shape_939.graphics.f("#666666").s().p("AgsBeQgQgKgJgQQgJgRAAgYQAAgWAIgRQAJgRAQgJQAQgJAWAAQANAAALADQALAFAHAGQAHAFADAHIAAhRIAiAAIAADKIgiAAIAAgYQgDAGgHAGQgGAHgLADQgLAFgOAAQgVAAgQgJgAghgIQgMAMAAAXQAAAYAMANQAMANAVAAQAUAAAMgLQAMgLABgUIAAgQQgCgTgLgKQgMgLgUAAQgVAAgMANg");
	this.shape_939.setTransform(1534.175,576.8);

	this.shape_940 = new cjs.Shape();
	this.shape_940.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAIAOAEQAPAFAOgBQAMABAIgEQAIgDABgHQAAgHgHgEQgHgEgMgDIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgOQACgNAHgJQAIgIAMgDQAMgEAPgBIAZACQAMABALADQALAEANAGIgKAbQgNgHgNgEQgOgFgOgBQgMAAgHAFQgIADgBAHQAAAGAHAEQAHAEALADIAUAFQANAEANAGQAMAGAHAJQAHAKgBAQQgDAOgIAJQgJAIgOAEQgNADgQAAQgTABgSgFg");
	this.shape_940.setTransform(1483.9875,579.55);

	this.shape_941 = new cjs.Shape();
	this.shape_941.graphics.f("#666666").s().p("AgQBpIgBiQIAiAAIAACQgAgOhFQgFgFgBgKQABgJAFgFQAGgGAIAAQAJAAAGAGQAGAFAAAJQAAAKgGAFQgGAGgJAAQgIAAgGgGg");
	this.shape_941.setTransform(1469.6,576.3);

	this.shape_942 = new cjs.Shape();
	this.shape_942.graphics.f("#666666").s().p("AgeBnQgLgDgIgEQgJgEgEgEIAPgWQAGAEAKAEQAKAEAPABQAHAAAJgCQAJgCAIgFQAIgFAFgKQAFgJAAgPIAAgMQgDAHgHAGQgHAGgLAEQgLADgNABQgXgBgPgJQgQgJgJgRQgIgQAAgXQAAgXAJgRQAIgRAQgJQAQgKAWAAQAOAAALAFQALAEAGAGQAHAGADAHIAAgZIAiAAIAACBQAAAWgHAPQgHAPgMAJQgLAJgPAFQgPAEgPAAQgPAAgMgDgAAAhOQgVAAgMAMQgMANgBAYQABAXAMAMQAMANAVAAQATAAAMgKQAMgJACgVIAAgQQgCgVgMgKQgLgKgSAAIgCAAg");
	this.shape_942.setTransform(1423.425,582.575);

	this.shape_943 = new cjs.Shape();
	this.shape_943.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgJgEQgHgDgKgBQgUAAgLAMQgKALgBAVIAABNIgiAAIgBiQIAjAAIAAAYQACgGAIgGQAGgGALgEQAKgFAOAAQAPAAAOAGQAOAFAIAPQAKANAAAZIAABTg");
	this.shape_943.setTransform(1401.8,579.4);

	this.shape_944 = new cjs.Shape();
	this.shape_944.graphics.f("#666666").s().p("AgQBpIgBiQIAiAAIAACQgAgOhFQgFgFgBgKQABgJAFgFQAGgGAIAAQAKAAAFAGQAGAFAAAJQAAAKgGAFQgFAGgKAAQgIAAgGgGg");
	this.shape_944.setTransform(1385.9,576.3);

	this.shape_945 = new cjs.Shape();
	this.shape_945.graphics.f("#666666").s().p("AhOBnIAAjKIAiAAIAAAYQADgGAHgGQAGgHALgDQALgFAOAAQAWAAAQAJQAPAKAJAQQAJASAAAWQAAAYgIAQQgJARgQAJQgQAJgWABQgNgBgLgEQgLgDgHgHQgHgGgDgGIAABRgAgehCQgMAKgCAWIAAAQQACAUAMAKQAMAKASAAQAWAAAMgNQAMgMAAgYQAAgXgMgNQgMgNgWAAIgBAAQgSAAgLAKg");
	this.shape_945.setTransform(1369.925,582.3);

	this.shape_946 = new cjs.Shape();
	this.shape_946.graphics.f("#666666").s().p("AhOBnIAAjKIAiAAIAAAYQADgGAHgGQAGgHALgDQALgFAOAAQAWAAAQAJQAPAKAJAQQAJASAAAWQAAAYgIAQQgJARgQAJQgQAJgWABQgNgBgLgEQgLgDgHgHQgHgGgDgGIAABRgAgehCQgMAKgCAWIAAAQQACAUAMAKQAMAKASAAQAWAAAMgNQAMgMAAgYQAAgXgMgNQgMgNgWAAIgBAAQgSAAgLAKg");
	this.shape_946.setTransform(1347.775,582.3);

	this.shape_947 = new cjs.Shape();
	this.shape_947.graphics.f("#666666").s().p("AgpBCQgRgJgKgRQgKgRAAgXQAAgWAKgRQAKgRARgJQASgKAXAAQAYAAASAKQARAJAKARQAKARAAAWQAAAXgKARQgKARgRAJQgSAKgYAAQgXAAgSgKgAgighQgMANgBAUQABAVAMANQANAMAVAAQAWAAANgMQAMgNABgVQgBgUgMgNQgNgMgWAAQgVAAgNAMg");
	this.shape_947.setTransform(1325.625,579.55);

	this.shape_948 = new cjs.Shape();
	this.shape_948.graphics.f("#666666").s().p("AAoBlIAAhQQAAgPgFgJQgFgIgJgEQgIgEgJAAQgUAAgLAMQgLALgBAUIAABNIgiAAIAAjKIAiAAIAABTQADgGAHgHQAHgGAKgEQALgFAOABQAPgBANAGQAOAGAJAOQAKAOAAAYIAABTg");
	this.shape_948.setTransform(1303.975,576.65);

	this.shape_949 = new cjs.Shape();
	this.shape_949.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAIAOAEQAPAFAOgBQAMABAIgEQAIgDABgHQAAgHgHgEQgHgEgMgDIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgOQACgNAHgJQAIgIAMgDQAMgEAPgBIAZACQAMABALADQALAEANAGIgKAbQgNgHgNgEQgOgFgOgBQgMAAgHAFQgIADgBAHQAAAGAHAEQAHAEALADIAUAFQANAEANAGQAMAGAHAJQAHAKgBAQQgDAOgIAJQgJAIgOAEQgNADgQAAQgTABgSgFg");
	this.shape_949.setTransform(1283.6875,579.55);

	this.shape_950 = new cjs.Shape();
	this.shape_950.graphics.f("#666666").s().p("AgmBCQgSgJgKgRQgKgRAAgXQAAgWAKgRQAKgRASgKQARgJAXAAQATAAAOAHQAPAHAJALQAKAMAEAPQAFAPgCAOIh2AAQACAVANAKQANALAUAAQANAAALgFQALgGAFgHIAWARQgLAOgQAHQgRAIgVAAQgXAAgSgKgAAtgPQgEgNgLgJQgLgIgQAAQgQAAgMAIQgMAHgEAPIBWAAIAAAAg");
	this.shape_950.setTransform(1804.7688,539.85);

	this.shape_951 = new cjs.Shape();
	this.shape_951.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgJgEQgHgEgKABQgUAAgKALQgMALAAAVIAABNIgiAAIgBiQIAjAAIAAAYQACgGAIgGQAGgGALgFQAKgEAOAAQAPAAAOAGQAOAGAIAOQAKANAAAZIAABTg");
	this.shape_951.setTransform(1783.4,539.7);

	this.shape_952 = new cjs.Shape();
	this.shape_952.graphics.f("#666666").s().p("AgQBpIgBiQIAiAAIAACQgAgOhFQgFgFgBgKQABgJAFgFQAGgGAIAAQAKAAAFAGQAGAFAAAJQAAAKgGAFQgFAGgKAAQgIAAgGgGg");
	this.shape_952.setTransform(1767.5,536.6);

	this.shape_953 = new cjs.Shape();
	this.shape_953.graphics.f("#666666").s().p("AgQBmIAAjLIAhAAIAADLg");
	this.shape_953.setTransform(1757.225,536.95);

	this.shape_954 = new cjs.Shape();
	this.shape_954.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgIgEQgJgEgJABQgUAAgLALQgLALAAAVIAABNIgjAAIAAiQIAjAAIAAAYQACgGAHgGQAHgGALgFQALgEANAAQAPAAAOAGQAOAGAIAOQAKANAAAZIAABTg");
	this.shape_954.setTransform(1741.3,539.7);

	this.shape_955 = new cjs.Shape();
	this.shape_955.graphics.f("#666666").s().p("AgpBCQgRgJgKgRQgKgRAAgXQAAgWAKgRQAKgRARgKQASgJAXAAQAYAAASAJQARAKAKARQAKARAAAWQAAAXgKARQgKARgRAJQgSAKgYAAQgXAAgSgKgAgighQgMAMgBAVQABAWAMAMQANAMAVAAQAWAAANgMQAMgMABgWQgBgVgMgMQgNgMgWAAQgVAAgNAMg");
	this.shape_955.setTransform(1719.675,539.85);

	this.shape_956 = new cjs.Shape();
	this.shape_956.graphics.f("#666666").s().p("AAoBmIAAhRQAAgPgFgJQgFgIgJgEQgIgEgJAAQgUAAgLAMQgLALgBAUIAABOIgiAAIAAjLIAiAAIAABTQADgHAHgGQAHgGAKgEQALgFAOAAQAPAAANAGQAOAGAJAOQAKAOAAAYIAABUg");
	this.shape_956.setTransform(1652.525,536.95);

	this.shape_957 = new cjs.Shape();
	this.shape_957.graphics.f("#666666").s().p("AgKBbQgMgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAEAIQAHAJANABQAFAAAGgCIAKgEIAKAYQgHAFgIADQgJACgLAAQgQAAgMgGg");
	this.shape_957.setTransform(1634.1,537.725);

	this.shape_958 = new cjs.Shape();
	this.shape_958.graphics.f("#666666").s().p("AgQBpIAAiQIAhAAIAACQgAgOhFQgGgFAAgKQAAgJAGgFQAGgGAIAAQAKAAAFAGQAFAFAAAJQAAAKgFAFQgFAGgKAAQgIAAgGgGg");
	this.shape_958.setTransform(1620.75,536.6);

	this.shape_959 = new cjs.Shape();
	this.shape_959.graphics.f("#666666").s().p("AApBJIgphoIgoBoIglAAIg4iQIAkAAIApBnIAphnIAfAAIApBnIAqhnIAkAAIg6CQg");
	this.shape_959.setTransform(1599.95,539.85);

	this.shape_960 = new cjs.Shape();
	this.shape_960.graphics.f("#666666").s().p("AgsBeQgQgKgJgQQgJgRAAgYQAAgWAIgQQAJgRAQgKQAQgJAWAAQANAAALADQALAFAHAFQAHAGADAIIAAhSIAiAAIAADKIgiAAIAAgYQgDAGgHAGQgGAHgLADQgLAFgOAAQgVAAgQgJgAghgIQgMAMAAAXQAAAYAMANQAMANAVAAQAUAAAMgLQAMgKABgVIAAgQQgCgTgLgKQgMgLgUAAQgVAAgMANg");
	this.shape_960.setTransform(1527.475,537.1);

	this.shape_961 = new cjs.Shape();
	this.shape_961.graphics.f("#666666").s().p("AgmBCQgSgJgKgRQgKgRAAgXQAAgWAKgRQAKgRASgKQARgJAXAAQATAAAOAHQAPAHAJALQAKAMAEAPQAFAPgCAOIh2AAQACAVANAKQANALAUAAQANAAALgFQALgGAFgHIAWARQgLAOgQAHQgRAIgVAAQgXAAgSgKgAAtgPQgEgNgLgJQgLgIgQAAQgQAAgMAIQgMAHgEAPIBWAAIAAAAg");
	this.shape_961.setTransform(1506.4688,539.85);

	this.shape_962 = new cjs.Shape();
	this.shape_962.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAHAOAFQAPAFAOgBQAMABAIgEQAIgDABgHQAAgHgHgFQgHgEgMgCIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgPQACgNAHgIQAIgIAMgDQAMgFAPAAIAZABQAMACALADQALAEANAGIgKAbQgNgHgNgEQgOgFgOgBQgMAAgHAFQgIADgBAHQAAAGAHAEQAHAEALADIAUAFQANAEANAGQAMAFAHAKQAHAKgBAQQgDAOgIAJQgJAIgOAEQgNAEgQgBQgTABgSgFg");
	this.shape_962.setTransform(1486.6875,539.85);

	this.shape_963 = new cjs.Shape();
	this.shape_963.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAHAOAFQAPAFAOgBQAMABAIgEQAIgDABgHQAAgHgHgFQgHgEgMgCIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgPQACgNAHgIQAIgIAMgDQAMgFAPAAIAZABQAMACALADQALAEANAGIgKAbQgNgHgNgEQgOgFgOgBQgMAAgHAFQgIADgBAHQAAAGAHAEQAHAEALADIAUAFQANAEANAGQAMAFAHAKQAHAKgBAQQgDAOgIAJQgJAIgOAEQgNAEgQgBQgTABgSgFg");
	this.shape_963.setTransform(1467.6875,539.85);

	this.shape_964 = new cjs.Shape();
	this.shape_964.graphics.f("#666666").s().p("AgmBCQgSgJgKgRQgKgRAAgXQAAgWAKgRQAKgRASgKQARgJAXAAQATAAAOAHQAPAHAJALQAKAMAEAPQAFAPgCAOIh2AAQACAVANAKQANALAUAAQANAAALgFQALgGAFgHIAWARQgLAOgQAHQgRAIgVAAQgXAAgSgKgAAtgPQgEgNgLgJQgLgIgQAAQgQAAgMAIQgMAHgEAPIBWAAIAAAAg");
	this.shape_964.setTransform(1448.1688,539.85);

	this.shape_965 = new cjs.Shape();
	this.shape_965.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAHAOAFQAPAFAOgBQAMABAIgEQAIgDABgHQAAgHgHgFQgHgEgMgCIgVgFQgNgEgLgGQgMgGgHgKQgHgKACgPQACgNAHgIQAIgIAMgDQAMgFAPAAIAZABQAMACALADQALAEANAGIgKAbQgNgHgNgEQgOgFgOgBQgMAAgHAFQgIADgBAHQAAAGAHAEQAHAEALADIAUAFQANAEANAGQAMAFAHAKQAHAKgBAQQgDAOgIAJQgJAIgOAEQgNAEgQgBQgTABgSgFg");
	this.shape_965.setTransform(1428.3875,539.85);

	this.shape_966 = new cjs.Shape();
	this.shape_966.graphics.f("#666666").s().p("AgRBiQgLgDgGgHQgHgGgDgGIAAAYIgiAAIAAjKIAiAAIAABSQADgIAHgGQAHgFALgFQALgDANAAQAWAAAQAJQAQAKAJARQAIAQAAAWQAAAYgJARQgJAQgPAKQgQAJgWAAQgOAAgLgFgAgegLQgMAKgCAUIAAAQQACAWAMAKQAMAKASAAQAWAAAMgNQAMgNAAgYQAAgXgMgMQgMgNgWAAQgSAAgMAKg");
	this.shape_966.setTransform(1408.625,537.1);

	this.shape_967 = new cjs.Shape();
	this.shape_967.graphics.f("#666666").s().p("AgpBCQgRgJgKgRQgKgRAAgXQAAgWAKgRQAKgRARgKQASgJAXAAQAYAAASAJQARAKAKARQAKARAAAWQAAAXgKARQgKARgRAJQgSAKgYAAQgXAAgSgKgAgighQgMAMgBAVQABAWAMAMQANAMAVAAQAWAAANgMQAMgMABgWQgBgVgMgMQgNgMgWAAQgVAAgNAMg");
	this.shape_967.setTransform(1386.475,539.85);

	this.shape_968 = new cjs.Shape();
	this.shape_968.graphics.f("#666666").s().p("AgQBmIAAjLIAhAAIAADLg");
	this.shape_968.setTransform(1324.975,536.95);

	this.shape_969 = new cjs.Shape();
	this.shape_969.graphics.f("#666666").s().p("AgpBJIAAiQIAjAAIAAAYQACgGAGgFQAGgGAKgEQAJgDAOgBIAAAcQgVAAgNAJQgMAJgBAXIAABMg");
	this.shape_969.setTransform(1313.3,539.825);

	this.shape_970 = new cjs.Shape();
	this.shape_970.graphics.f("#666666").s().p("AgQBpIAAiQIAhAAIAACQgAgOhFQgGgFAAgKQAAgJAGgFQAFgGAJAAQAJAAAGAGQAFAFABAJQgBAKgFAFQgGAGgJAAQgJAAgFgGg");
	this.shape_970.setTransform(1300.6,536.6);

	this.shape_971 = new cjs.Shape();
	this.shape_971.graphics.f("#666666").s().p("AgeBnQgLgDgIgEQgJgEgEgEIAPgWQAGAEAKAEQAKAEAPABQAHAAAJgCQAJgCAIgFQAIgFAFgKQAFgJAAgPIAAgMQgDAHgHAGQgHAGgLAEQgLADgNABQgXgBgPgJQgQgJgJgRQgIgQAAgXQAAgXAJgRQAIgRAQgJQAQgKAWAAQAOAAALAFQALAEAGAGQAHAGADAHIAAgZIAiAAIAACBQAAAWgHAPQgHAPgMAJQgLAJgPAFQgPAEgPAAQgPAAgMgDgAAAhOQgVAAgMAMQgMANgBAYQABAXAMAMQAMANAVAAQATAAAMgKQAMgJACgVIAAgQQgCgVgMgKQgLgKgSAAIgCAAg");
	this.shape_971.setTransform(1284.125,542.875);

	this.shape_972 = new cjs.Shape();
	this.shape_972.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_972.setTransform(1804.675,500.125);

	this.shape_973 = new cjs.Shape();
	this.shape_973.graphics.f("#666666").s().p("AgPAhIAAAAIgBAAIgBgBIAAgCIABgCQAGgFADgHQAEgGAAgHQgHgBgEgEQgDgEAAgIQAAgIAFgFQAFgFAHAAQAIAAAFAFQAFAFAAAIQABAJgDAHQgDAJgHAIQgGAIgOAGg");
	this.shape_973.setTransform(1771.7292,507.525);

	this.shape_974 = new cjs.Shape();
	this.shape_974.graphics.f("#666666").s().p("AgmBCQgSgJgKgRQgKgRAAgXQAAgWAKgRQAKgRASgKQARgJAXAAQATAAAOAHQAPAHAJALQAKAMAEAPQAFAPgCAOIh2AAQACAVANALQANAKAUAAQANAAALgFQALgFAFgIIAWARQgLAOgQAHQgRAIgVAAQgXAAgSgKgAAtgPQgEgNgLgJQgLgIgQAAQgQAAgMAHQgMAIgEAPIBWAAIAAAAg");
	this.shape_974.setTransform(1756.1688,500.15);

	this.shape_975 = new cjs.Shape();
	this.shape_975.graphics.f("#666666").s().p("AgeBnQgLgDgIgEQgJgEgEgEIAPgWQAGAEAKAEQAKAEAPABQAHAAAJgCQAJgCAIgFQAIgFAFgKQAFgJAAgPIAAgMQgDAHgHAGQgHAGgLAEQgLADgNABQgXgBgPgJQgQgJgJgRQgIgQAAgXQAAgXAJgRQAIgRAQgJQAQgKAWAAQAOAAALAFQALAEAGAGQAHAGADAHIAAgZIAiAAIAACBQAAAWgHAPQgHAPgMAJQgLAJgPAFQgPAEgPAAQgPAAgMgDgAAAhOQgVAAgMAMQgMANgBAYQABAXAMAMQAMANAVAAQATAAAMgKQAMgJACgVIAAgQQgCgVgMgKQgLgKgSAAIgCAAg");
	this.shape_975.setTransform(1734.275,503.175);

	this.shape_976 = new cjs.Shape();
	this.shape_976.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_976.setTransform(1712.825,500.125);

	this.shape_977 = new cjs.Shape();
	this.shape_977.graphics.f("#666666").s().p("AAfBmIgwg9IgUAUIAAApIgiAAIAAjLIAiAAIAAB3IA+g8IAuAAIhBA+IBCBSg");
	this.shape_977.setTransform(1694.6,497.25);

	this.shape_978 = new cjs.Shape();
	this.shape_978.graphics.f("#666666").s().p("AgiBCQgSgJgKgRQgKgRABgXQgBgWAKgRQAKgRASgKQASgJAXAAQAWAAARAIQARAJAJAPIgZARQgGgJgLgGQgKgEgNAAQgVAAgNAMQgNANAAAUQAAAWANAMQANAMAVABQAOAAAJgGQALgEAGgKIAZARQgJAPgRAIQgRAJgWAAQgXAAgSgKg");
	this.shape_978.setTransform(1674.85,500.15);

	this.shape_979 = new cjs.Shape();
	this.shape_979.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_979.setTransform(1654.475,500.125);

	this.shape_980 = new cjs.Shape();
	this.shape_980.graphics.f("#666666").s().p("AhOBnIAAjKIAiAAIAAAYQADgGAHgHQAGgFALgFQALgEAOAAQAWAAAQAKQAPAJAJARQAJARAAAWQAAAXgIARQgJAQgQAKQgQAJgWABQgNgBgLgEQgLgDgHgHQgHgFgDgHIAABRgAgehBQgMAKgCAUIAAARQACAUAMAKQAMAKASAAQAWAAAMgNQAMgMAAgYQAAgXgMgNQgMgMgWAAIgBgBQgSAAgLALg");
	this.shape_980.setTransform(1633.525,502.9);

	this.shape_981 = new cjs.Shape();
	this.shape_981.graphics.f("#666666").s().p("AgmBCQgSgJgKgRQgKgRAAgXQAAgWAKgRQAKgRASgKQARgJAXAAQATAAAOAHQAPAHAJALQAKAMAEAPQAFAPgCAOIh2AAQACAVANALQANAKAUAAQANAAALgFQALgFAFgIIAWARQgLAOgQAHQgRAIgVAAQgXAAgSgKgAAtgPQgEgNgLgJQgLgIgQAAQgQAAgMAHQgMAIgEAPIBWAAIAAAAg");
	this.shape_981.setTransform(1594.0688,500.15);

	this.shape_982 = new cjs.Shape();
	this.shape_982.graphics.f("#666666").s().p("AgeBnQgLgDgIgEQgJgEgEgEIAPgWQAGAEAKAEQAKAEAPABQAHAAAJgCQAJgCAIgFQAIgFAFgKQAFgJAAgPIAAgMQgDAHgHAGQgHAGgLAEQgLADgNABQgXgBgPgJQgQgJgJgRQgIgQAAgXQAAgXAJgRQAIgRAQgJQAQgKAWAAQAOAAALAFQALAEAGAGQAHAGADAHIAAgZIAiAAIAACBQAAAWgHAPQgHAPgMAJQgLAJgPAFQgPAEgPAAQgPAAgMgDgAAAhOQgVAAgMAMQgMANgBAYQABAXAMAMQAMANAVAAQATAAAMgKQAMgJACgVIAAgQQgCgVgMgKQgLgKgSAAIgCAAg");
	this.shape_982.setTransform(1572.175,503.175);

	this.shape_983 = new cjs.Shape();
	this.shape_983.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgJgEQgIgEgJABQgUAAgKALQgMALgBAVIAABNIghAAIgBiQIAiAAIAAAZQAEgHAGgGQAHgHAKgEQAMgEANAAQAPAAANAFQAOAHAJAOQAKAOAAAYIAABTg");
	this.shape_983.setTransform(1550.55,500);

	this.shape_984 = new cjs.Shape();
	this.shape_984.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_984.setTransform(1529.125,500.125);

	this.shape_985 = new cjs.Shape();
	this.shape_985.graphics.f("#666666").s().p("AgpBJIAAiQIAiAAIAAAYQAEgGAFgFQAGgGAKgEQAJgDAOgBIAAAcQgVAAgNAJQgMAJgCAXIAABMg");
	this.shape_985.setTransform(1512.75,500.125);

	this.shape_986 = new cjs.Shape();
	this.shape_986.graphics.f("#666666").s().p("AgKBbQgMgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAEAIQAHAJANABIALgCIAKgEIAKAYQgGAFgJADQgJACgLAAQgQAAgMgGg");
	this.shape_986.setTransform(1497.85,498.025);

	this.shape_987 = new cjs.Shape();
	this.shape_987.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAHAOAFQAPAEAOAAQAMAAAIgDQAIgDABgHQAAgHgHgFQgHgEgMgCIgVgFQgNgEgLgGQgMgFgHgLQgHgKACgPQACgMAHgIQAIgJAMgDQAMgFAPAAIAZABQAMACALAEQALACANAIIgKAaQgNgHgNgEQgOgFgOgBQgMAAgHAFQgIADgBAHQAAAHAHAEQAHADALADIAUAFQANAEANAGQAMAFAHAKQAHALgBAPQgDAOgIAIQgJAJgOAEQgNAEgQgBQgTABgSgFg");
	this.shape_987.setTransform(1480.1375,500.15);

	this.shape_988 = new cjs.Shape();
	this.shape_988.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_988.setTransform(1441.575,500.125);

	this.shape_989 = new cjs.Shape();
	this.shape_989.graphics.f("#666666").s().p("AgeBnQgLgDgIgEQgJgEgEgEIAPgWQAGAEAKAEQAKAEAPABQAHAAAJgCQAJgCAIgFQAIgFAFgKQAFgJAAgPIAAgMQgDAHgHAGQgHAGgLAEQgLADgNABQgXgBgPgJQgQgJgJgRQgIgQAAgXQAAgXAJgRQAIgRAQgJQAQgKAWAAQAOAAALAFQALAEAGAGQAHAGADAHIAAgZIAiAAIAACBQAAAWgHAPQgHAPgMAJQgLAJgPAFQgPAEgPAAQgPAAgMgDgAAAhOQgVAAgMAMQgMANgBAYQABAXAMAMQAMANAVAAQATAAAMgKQAMgJACgVIAAgQQgCgVgMgKQgLgKgSAAIgCAAg");
	this.shape_989.setTransform(1402.575,503.175);

	this.shape_990 = new cjs.Shape();
	this.shape_990.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgIgEQgJgEgJABQgUAAgLALQgLALAAAVIAABNIgjAAIAAiQIAjAAIAAAZQADgHAGgGQAHgHAKgEQAMgEANAAQAPAAANAFQAOAHAKAOQAJAOAAAYIAABTg");
	this.shape_990.setTransform(1380.95,500);

	this.shape_991 = new cjs.Shape();
	this.shape_991.graphics.f("#666666").s().p("AgQBpIAAiQIAhAAIAACQgAgOhEQgGgGAAgKQAAgJAGgFQAFgGAJAAQAJAAAGAGQAFAFAAAJQAAAKgFAGQgGAFgJAAQgJAAgFgFg");
	this.shape_991.setTransform(1365.05,496.9);

	this.shape_992 = new cjs.Shape();
	this.shape_992.graphics.f("#666666").s().p("AAoBKIAAhPQAAgPgFgKQgFgJgIgEQgJgEgJABQgUAAgLALQgKALgCAVIAABNIgiAAIAAiQIAiAAIAAAZQAEgHAGgGQAHgHAKgEQALgEAOAAQAPAAANAFQAOAHAKAOQAJAOAAAYIAABTg");
	this.shape_992.setTransform(1349.1,500);

	this.shape_993 = new cjs.Shape();
	this.shape_993.graphics.f("#666666").s().p("AgmBCQgSgJgKgRQgKgRAAgXQAAgWAKgRQAKgRASgKQARgJAXAAQATAAAOAHQAPAHAJALQAKAMAEAPQAFAPgCAOIh2AAQACAVANALQANAKAUAAQANAAALgFQALgFAFgIIAWARQgLAOgQAHQgRAIgVAAQgXAAgSgKgAAtgPQgEgNgLgJQgLgIgQAAQgQAAgMAHQgMAIgEAPIBWAAIAAAAg");
	this.shape_993.setTransform(1327.7188,500.15);

	this.shape_994 = new cjs.Shape();
	this.shape_994.graphics.f("#666666").s().p("AhOBnIAAjKIAiAAIAAAYQADgGAHgHQAGgFALgFQALgEAOAAQAWAAAQAKQAPAJAJARQAJARAAAWQAAAXgIARQgJAQgQAKQgQAJgWABQgNgBgLgEQgLgDgHgHQgHgFgDgHIAABRgAgehBQgMAKgCAUIAAARQACAUAMAKQAMAKASAAQAWAAAMgNQAMgMAAgYQAAgXgMgNQgMgMgWAAIgBgBQgSAAgLALg");
	this.shape_994.setTransform(1306.325,502.9);

	this.shape_995 = new cjs.Shape();
	this.shape_995.graphics.f("#666666").s().p("AgpBCQgRgJgKgRQgKgRAAgXQAAgWAKgRQAKgRARgKQASgJAXAAQAYAAASAJQARAKAKARQAKARAAAWQAAAXgKARQgKARgRAJQgSAKgYAAQgXAAgSgKgAgighQgMANgBAUQABAWAMAMQANAMAVABQAWgBANgMQAMgMABgWQgBgUgMgNQgNgMgWAAQgVAAgNAMg");
	this.shape_995.setTransform(1284.175,500.15);

	this.shape_996 = new cjs.Shape();
	this.shape_996.graphics.f("#666666").s().p("AgpBJIAAiQIAiAAIAAAYQADgGAFgFQAHgGAJgEQALgDAOgBIAAAcQgWAAgNAJQgMAJgCAXIAABMg");
	this.shape_996.setTransform(1808.6,460.425);

	this.shape_997 = new cjs.Shape();
	this.shape_997.graphics.f("#666666").s().p("AgmBDQgSgKgKgRQgKgRAAgXQAAgWAKgRQAKgRASgKQARgJAXAAQATAAAOAHQAPAHAJALQAKAMAEAPQAFAPgCAOIh2AAQACAVANALQANAKAUAAQANAAALgFQALgGAFgHIAWASQgLANgQAHQgRAIgVAAQgXAAgSgJgAAtgPQgEgNgLgJQgLgIgQgBQgQABgMAHQgMAJgEAOIBWAAIAAAAg");
	this.shape_997.setTransform(1790.4188,460.45);

	this.shape_998 = new cjs.Shape();
	this.shape_998.graphics.f("#666666").s().p("AgKBbQgMgHgHgNQgHgNAAgUIAAg8IgQAAIAAgcIAQAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAFAIQAFAJAOABIAKgCIALgEIAKAYQgGAFgJADQgJACgKAAQgRAAgMgGg");
	this.shape_998.setTransform(1773.1,458.325);

	this.shape_999 = new cjs.Shape();
	this.shape_999.graphics.f("#666666").s().p("AgkBpIAAh0IgRAAIABgcIAQAAIAAgHQABgUAHgMQAHgNAMgGQALgHAQAAQALAAAJADQAJACAHAGIgLAXIgJgDQgEgCgGAAQgOAAgHAHQgFAIAAAOIAAAHIAqAAIAAAcIgqAAIAAB0g");
	this.shape_999.setTransform(1757.975,457.25);

	this.shape_1000 = new cjs.Shape();
	this.shape_1000.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_1000.setTransform(1739.475,460.425);

	this.shape_1001 = new cjs.Shape();
	this.shape_1001.graphics.f("#666666").s().p("AgKBbQgMgHgHgNQgHgNAAgUIAAg8IgQAAIAAgcIAQAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAFAIQAFAJAOABIAKgCIALgEIAKAYQgGAFgJADQgJACgLAAQgQAAgMgGg");
	this.shape_1001.setTransform(1682.1,458.325);

	this.shape_1002 = new cjs.Shape();
	this.shape_1002.graphics.f("#666666").s().p("AgpBFQgNgHgJgNQgJgOgBgaIAAhSIAiAAIAABPQAAAQAFAJQAFAJAIAEQAIAEAKAAQAUAAALgMQAKgKACgWIAAhNIAiAAIAACQIgiAAIAAgZQgEAHgGAGQgHAHgLADQgKAFgOAAQgPAAgOgFg");
	this.shape_1002.setTransform(1663.075,460.6);

	this.shape_1003 = new cjs.Shape();
	this.shape_1003.graphics.f("#666666").s().p("AgpBDQgRgKgKgRQgKgRAAgXQAAgWAKgRQAKgRARgKQASgJAXAAQAYAAASAJQARAKAKARQAKARAAAWQAAAXgKARQgKARgRAKQgSAJgYAAQgXAAgSgJgAgighQgMANgBAUQABAWAMAMQANAMAVABQAWgBANgMQAMgMABgWQgBgUgMgNQgNgMgWgBQgVABgNAMg");
	this.shape_1003.setTransform(1641.425,460.45);

	this.shape_1004 = new cjs.Shape();
	this.shape_1004.graphics.f("#666666").s().p("AgRBiQgLgDgGgHQgHgGgDgHIAAAZIgiAAIAAjKIAiAAIAABSQADgHAHgHQAHgGALgEQALgDANAAQAWAAAQAJQAQAJAJASQAIAPAAAXQAAAXgJASQgJARgPAIQgQAKgWAAQgOAAgLgFgAgegLQgMAKgCAUIAAARQACAVAMAJQAMALASAAQAWAAAMgNQAMgNAAgYQAAgXgMgMQgMgNgWAAQgSAAgMAKg");
	this.shape_1004.setTransform(1619.725,457.7);

	this.shape_1005 = new cjs.Shape();
	this.shape_1005.graphics.f("#666666").s().p("AgqBHQgNgEgIgKQgIgKAAgQQAAgSAIgKQAJgJANgEQANgEANAAIA1AAQgBgQgKgIQgKgJgRAAQgOAAgOAEQgNADgMAJIgNgWQAHgHALgFQAKgEANgDQAMgDANAAQALAAANADQAMADALAHQALAHAHAMQAHAMAAASIAABWIgiAAIAAgUQgJAKgNAGQgNAHgRAAQgPAAgNgFgAgfAMQgIAGAAAKQAAAIAFAFQAFAGAHACQAHACAIAAQAJAAAJgDQAJgCAHgGQAIgGADgKIAAgTIgtAAQgQABgIAGg");
	this.shape_1005.setTransform(1597.775,460.425);

	this.shape_1006 = new cjs.Shape();
	this.shape_1006.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAIAOAEQAPAEAOAAQAMAAAIgDQAIgDABgHQAAgIgHgEQgHgEgMgCIgVgFQgNgDgLgHQgMgFgHgLQgHgKACgPQACgNAHgHQAIgJAMgDQAMgFAPAAIAZABQAMACALAEQALACANAIIgKAbQgNgIgNgEQgOgFgOgBQgMABgHADQgIAEgBAHQAAAGAHAFQAHAEALACIAUAFQANAEANAGQAMAFAHAKQAHALgBAPQgDAOgIAIQgJAJgOAEQgNADgQAAQgTAAgSgEg");
	this.shape_1006.setTransform(1537.9375,460.45);

	this.shape_1007 = new cjs.Shape();
	this.shape_1007.graphics.f("#666666").s().p("AgQBpIAAiQIAhAAIAACQgAgOhEQgGgGABgKQgBgJAGgGQAGgFAIAAQAKAAAFAFQAFAGAAAJQAAAKgFAGQgFAFgKAAQgIAAgGgFg");
	this.shape_1007.setTransform(1523.55,457.2);

	this.shape_1008 = new cjs.Shape();
	this.shape_1008.graphics.f("#666666").s().p("Ag5BoIgOgEIAJgbIAHABIAGABQAHABAGgFQAGgEAEgIIADgGIADgIIADgGIhCiQIAkAAIAvBpIAwhpIAkAAIhSCyQgHAQgMAJQgMAIgPAAQgHAAgGgCg");
	this.shape_1008.setTransform(1468.175,463.8);

	this.shape_1009 = new cjs.Shape();
	this.shape_1009.graphics.f("#666666").s().p("AgpBJIAAiQIAiAAIAAAYQAEgGAEgFQAHgGAKgEQAJgDAPgBIAAAcQgWAAgNAJQgMAJgCAXIAABMg");
	this.shape_1009.setTransform(1450.75,460.425);

	this.shape_1010 = new cjs.Shape();
	this.shape_1010.graphics.f("#666666").s().p("AgpBDQgRgKgKgRQgKgRAAgXQAAgWAKgRQAKgRARgKQASgJAXAAQAYAAASAJQARAKAKARQAKARAAAWQAAAXgKARQgKARgRAKQgSAJgYAAQgXAAgSgJgAgighQgMANgBAUQABAWAMAMQANAMAVABQAWgBANgMQAMgMABgWQgBgUgMgNQgNgMgWgBQgVABgNAMg");
	this.shape_1010.setTransform(1432.325,460.45);

	this.shape_1011 = new cjs.Shape();
	this.shape_1011.graphics.f("#666666").s().p("AgKBbQgMgHgHgNQgHgNAAgUIAAg8IgRAAIAAgcIARAAIAAguIAiAAIAAAuIAqAAIAAAcIgqAAIAAA7QAAAOAFAIQAFAJAOABIAKgCIALgEIAKAYQgGAFgJADQgJACgLAAQgQAAgMgGg");
	this.shape_1011.setTransform(1414.7,458.325);

	this.shape_1012 = new cjs.Shape();
	this.shape_1012.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAIAOAEQAPAEAOAAQAMAAAIgDQAIgDABgHQAAgIgHgEQgHgEgMgCIgVgFQgNgDgLgHQgMgFgHgLQgHgKACgPQACgNAHgHQAIgJAMgDQAMgFAPAAIAZABQAMACALAEQALACANAIIgKAbQgNgIgNgEQgOgFgOgBQgMABgHADQgIAEgBAHQAAAGAHAFQAHAEALACIAUAFQANAEANAGQAMAFAHAKQAHALgBAPQgDAOgIAIQgJAJgOAEQgNADgQAAQgTAAgSgEg");
	this.shape_1012.setTransform(1396.9875,460.45);

	this.shape_1013 = new cjs.Shape();
	this.shape_1013.graphics.f("#666666").s().p("AggBIQgSgEgRgLIAMgZQAOAIAOAEQAPAEAOAAQAMAAAIgDQAIgDABgHQAAgIgHgEQgHgEgMgCIgVgFQgNgDgLgHQgMgFgHgLQgHgKACgPQACgNAHgHQAIgJAMgDQAMgFAPAAIAZABQAMACALAEQALACANAIIgKAbQgNgIgNgEQgOgFgOgBQgMABgHADQgIAEgBAHQAAAGAHAFQAHAEALACIAUAFQANAEANAGQAMAFAHAKQAHALgBAPQgDAOgIAIQgJAJgOAEQgNADgQAAQgTAAgSgEg");
	this.shape_1013.setTransform(1336.8875,460.45);

	this.shape_1014 = new cjs.Shape();
	this.shape_1014.graphics.f("#666666").s().p("AgQBpIgBiQIAiAAIAACQgAgOhEQgGgGABgKQgBgJAGgGQAGgFAIAAQAKAAAFAFQAGAGgBAJQABAKgGAGQgFAFgKAAQgIAAgGgFg");
	this.shape_1014.setTransform(1322.5,457.2);

	this.shape_1015 = new cjs.Shape();
	this.shape_1015.graphics.f("#666666").s().p("AAoBmIAAhQQAAgQgFgJQgFgJgJgDQgIgEgJAAQgUAAgLAMQgLALgBAUIAABOIgiAAIAAjLIAiAAIAABTQADgHAHgFQAHgHAKgEQALgEAOgBQAPABANAFQAOAGAJAOQAKAOAAAYIAABUg");
	this.shape_1015.setTransform(1306.575,457.55);

	this.shape_1016 = new cjs.Shape();
	this.shape_1016.graphics.f("#666666").s().p("AgQBmIAAisIhDAAIAAgfICnAAIAAAfIhDAAIAACsg");
	this.shape_1016.setTransform(1284.55,457.55);

	this.shape_1017 = new cjs.Shape();
	this.shape_1017.graphics.f("#CC0033").s().p("AANCMIghhSIAABSIg4AAIAAkXIA4AAIAAB9IAahIIA6AAIgoBjIA2B/g");
	this.shape_1017.setTransform(1669.3,378.1);

	this.shape_1018 = new cjs.Shape();
	this.shape_1018.graphics.f("#CC0033").s().p("AhABEIAAiHQAAgwBBAAQBAAAAAAuIAAA4Ig4AAIAAg3QAAgLgJAAQgJAAAAALIAACKQAAALAJAAQAJAAAAgLIAAg3IA4AAIAAA3QAAAuhAAAQhBAAAAgwg");
	this.shape_1018.setTransform(1650.775,380.825);

	this.shape_1019 = new cjs.Shape();
	this.shape_1019.graphics.f("#CC0033").s().p("AgbCMIAAjiIA3AAIAADigAgbhiIAAgpIA3AAIAAApg");
	this.shape_1019.setTransform(1637.325,378.1);

	this.shape_1020 = new cjs.Shape();
	this.shape_1020.graphics.f("#CC0033").s().p("AgbCMIAAkXIA3AAIAAEXg");
	this.shape_1020.setTransform(1627.55,378.1);

	this.shape_1021 = new cjs.Shape();
	this.shape_1021.graphics.f("#CC0033").s().p("AhDBcIAAizQABg3BGABQBAgBgBAyIAAAzIg3AAIAAg3QAAgIgJAAQgIAAAAAIIAADAQAAAIAIgBQAJABAAgIIAAhEIA3AAIAABHQABATgUAMQgTAMgZAAQhGAAgBgyg");
	this.shape_1021.setTransform(1613.7,378.1);

	this.shape_1022 = new cjs.Shape();
	this.shape_1022.graphics.f("#CC0033").s().p("AAVCIQglAAgHgLQgIgLAAghIAAiJIgYAAIAAgiIAYAAIAAgtIA3AAIAAAtIAeAAIAAAiIgeAAIAACJQAAAKAGADQAGAEAUAAIAAAmg");
	this.shape_1022.setTransform(1587.125,378.475);

	this.shape_1023 = new cjs.Shape();
	this.shape_1023.graphics.f("#CC0033").s().p("AhABGIAAgwIA3AAIAAAwQAAALAJAAQAJAAAAgWQAAgdgKgIQgsgWgJgJQgJgJAAgSIAAgfQAAgwBAAAQA/AAAAAuIAAAtIg2AAIABgbQAAgcgLAAQgJAAAAARQAAATAFAJQAEAJAuAXQATANAAAXIAAAiQAAAwhBAAQhAAAAAgug");
	this.shape_1023.setTransform(1571.075,380.825);

	this.shape_1024 = new cjs.Shape();
	this.shape_1024.graphics.f("#CC0033").s().p("AhABQIAAgtQAAgPALgMQALgKAhgRQATgKAAgGIAAghQAAgLgKAAQgKAAAAAbIABAOIAAAPIg1AAIAAguQAAguBBAAQA+AAAAAwIAAC0IgxAAIAAgJQgGAMgdAAQgtAAAAgkgAgJAdIAAApQAAALAJAAQAKAAAAgLIAAg6QgTAFAAAMg");
	this.shape_1024.setTransform(1553.725,380.825);

	this.shape_1025 = new cjs.Shape();
	this.shape_1025.graphics.f("#CC0033").s().p("Ag5CMIAAkXIA9AAIAADzIA2AAIAAAkg");
	this.shape_1025.setTransform(1537.475,378.1);

	this.shape_1026 = new cjs.Shape();
	this.shape_1026.graphics.f("#CC0033").s().p("AhABEIAAiHQAAgwBAAAQBBAAAAAuIAABWIhKAAIAAA1QAAALAJAAQAJAAAAgLIAAguIA4AAIAAAuQAAAuhBAAQhAAAAAgwgAgJhEIAAA0IASAAIAAg0QAAgLgJAAQgJAAAAALg");
	this.shape_1026.setTransform(1510.65,380.825);

	this.shape_1027 = new cjs.Shape();
	this.shape_1027.graphics.f("#CC0033").s().p("AAJCMIAAi2QAAgKgJAAQgJAAAAAKIAAC2Ig3AAIAAkXIA3AAIAAA8QAKgIAYAAQARgBALAKQAMAIAAAOIAADEg");
	this.shape_1027.setTransform(1493.35,378.1);

	this.shape_1028 = new cjs.Shape();
	this.shape_1028.graphics.f("#CC0033").s().p("AgeCMIAAjzIgiAAIAAgkICBAAIAAAkIgiAAIAADzg");
	this.shape_1028.setTransform(1476.2,378.1);

	this.shape_1029 = new cjs.Shape();
	this.shape_1029.graphics.f("#CC0033").s().p("AgYBYIAAgpIAxAAIAAApgAgYguIAAgpIAxAAIAAApg");
	this.shape_1029.setTransform(1452.975,383.375);

	this.shape_1030 = new cjs.Shape();
	this.shape_1030.graphics.f("#CC0033").s().p("AhABEIAAiHQAAgwBAAAQBBAAAAAuIAABWIhKAAIAAA1QAAALAJAAQAJAAAAgLIAAguIA4AAIAAAuQAAAuhBAAQhAAAAAgwgAgJhEIAAA0IASAAIAAg0QAAgLgJAAQgJAAAAALg");
	this.shape_1030.setTransform(1439.7,380.825);

	this.shape_1031 = new cjs.Shape();
	this.shape_1031.graphics.f("#CC0033").s().p("AgbCMIAAkXIA3AAIAAEXg");
	this.shape_1031.setTransform(1426.1,378.1);

	this.shape_1032 = new cjs.Shape();
	this.shape_1032.graphics.f("#CC0033").s().p("AAVCIQglAAgHgLQgIgLAAghIAAiJIgYAAIAAgiIAYAAIAAgtIA3AAIAAAtIAeAAIAAAiIgeAAIAACJQAAAKAGADQAGAEAUAAIAAAmg");
	this.shape_1032.setTransform(1413.625,378.475);

	this.shape_1033 = new cjs.Shape();
	this.shape_1033.graphics.f("#CC0033").s().p("AgbCMIAAjiIA3AAIAADigAgbhiIAAgpIA3AAIAAApg");
	this.shape_1033.setTransform(1401.275,378.1);

	this.shape_1034 = new cjs.Shape();
	this.shape_1034.graphics.f("#CC0033").s().p("AgdCMIAAjzIgjAAIAAgkICBAAIAAAkIgiAAIAADzg");
	this.shape_1034.setTransform(1387.95,378.1);

	this.instance_20 = new lib.Screenshot20260119061311();
	this.instance_20.setTransform(884,710,0.2854,0.2854);

	this.instance_21 = new lib.Screenshot20260119061255();
	this.instance_21.setTransform(502,699,0.2818,0.295);

	this.instance_22 = new lib.Screenshot20260119061203();
	this.instance_22.setTransform(111,699,0.2922,0.2922);

	this.instance_23 = new lib.Screenshot20260119061153();
	this.instance_23.setTransform(883,478,0.2778,0.2873);

	this.instance_24 = new lib.Screenshot20260119061138();
	this.instance_24.setTransform(518,478,0.2776,0.2738);

	this.instance_25 = new lib.Screenshot20260119061124();
	this.instance_25.setTransform(110,473,0.2774,0.2774);

	this.instance_26 = new lib.Screenshot20260119061050();
	this.instance_26.setTransform(884,253,0.2786,0.2822);

	this.instance_27 = new lib.Screenshot20260119061036();
	this.instance_27.setTransform(502,253,0.2875,0.2783);

	this.instance_28 = new lib.Screenshot20260119061001();
	this.instance_28.setTransform(111,252,0.2801,0.2808);

	this.instance_29 = new lib.OrangeWhiteGradientCreativePortfolioPresentation();
	this.instance_29.setTransform(0,2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.shape_1034},{t:this.shape_1033},{t:this.shape_1032},{t:this.shape_1031},{t:this.shape_1030},{t:this.shape_1029},{t:this.shape_1028},{t:this.shape_1027},{t:this.shape_1026},{t:this.shape_1025},{t:this.shape_1024},{t:this.shape_1023},{t:this.shape_1022},{t:this.shape_1021},{t:this.shape_1020},{t:this.shape_1019},{t:this.shape_1018},{t:this.shape_1017},{t:this.shape_1016},{t:this.shape_1015},{t:this.shape_1014},{t:this.shape_1013},{t:this.shape_1012},{t:this.shape_1011},{t:this.shape_1010},{t:this.shape_1009},{t:this.shape_1008},{t:this.shape_1007},{t:this.shape_1006},{t:this.shape_1005},{t:this.shape_1004},{t:this.shape_1003},{t:this.shape_1002},{t:this.shape_1001},{t:this.shape_1000},{t:this.shape_999},{t:this.shape_998},{t:this.shape_997},{t:this.shape_996},{t:this.shape_995},{t:this.shape_994},{t:this.shape_993},{t:this.shape_992},{t:this.shape_991},{t:this.shape_990},{t:this.shape_989},{t:this.shape_988},{t:this.shape_987},{t:this.shape_986},{t:this.shape_985},{t:this.shape_984},{t:this.shape_983},{t:this.shape_982},{t:this.shape_981},{t:this.shape_980},{t:this.shape_979},{t:this.shape_978},{t:this.shape_977},{t:this.shape_976},{t:this.shape_975},{t:this.shape_974},{t:this.shape_973},{t:this.shape_972},{t:this.shape_971},{t:this.shape_970},{t:this.shape_969},{t:this.shape_968},{t:this.shape_967},{t:this.shape_966},{t:this.shape_965},{t:this.shape_964},{t:this.shape_963},{t:this.shape_962},{t:this.shape_961},{t:this.shape_960},{t:this.shape_959},{t:this.shape_958},{t:this.shape_957},{t:this.shape_956},{t:this.shape_955},{t:this.shape_954},{t:this.shape_953},{t:this.shape_952},{t:this.shape_951},{t:this.shape_950},{t:this.shape_949},{t:this.shape_948},{t:this.shape_947},{t:this.shape_946},{t:this.shape_945},{t:this.shape_944},{t:this.shape_943},{t:this.shape_942},{t:this.shape_941},{t:this.shape_940},{t:this.shape_939},{t:this.shape_938},{t:this.shape_937},{t:this.shape_936},{t:this.shape_935},{t:this.shape_934},{t:this.shape_933},{t:this.shape_932},{t:this.shape_931},{t:this.shape_930},{t:this.shape_929},{t:this.shape_928},{t:this.shape_927},{t:this.shape_926},{t:this.shape_925},{t:this.shape_924},{t:this.shape_923},{t:this.shape_922},{t:this.shape_921},{t:this.shape_920},{t:this.shape_919},{t:this.shape_918},{t:this.shape_917},{t:this.shape_916},{t:this.shape_915},{t:this.shape_914},{t:this.shape_913},{t:this.shape_912},{t:this.shape_911},{t:this.shape_910},{t:this.shape_909},{t:this.shape_908},{t:this.shape_907},{t:this.shape_906},{t:this.shape_905},{t:this.shape_904},{t:this.shape_903},{t:this.shape_902},{t:this.shape_901},{t:this.shape_900},{t:this.shape_899},{t:this.shape_898},{t:this.shape_897},{t:this.shape_896},{t:this.shape_895},{t:this.shape_894},{t:this.shape_893},{t:this.shape_892},{t:this.shape_891},{t:this.shape_890},{t:this.shape_889},{t:this.shape_888},{t:this.shape_887},{t:this.shape_886},{t:this.shape_885},{t:this.shape_884},{t:this.shape_883},{t:this.shape_882},{t:this.shape_881},{t:this.shape_880},{t:this.shape_879},{t:this.shape_878},{t:this.shape_877},{t:this.shape_876},{t:this.shape_875},{t:this.shape_874},{t:this.shape_873},{t:this.shape_872},{t:this.shape_871},{t:this.shape_870},{t:this.shape_869},{t:this.shape_868},{t:this.shape_867},{t:this.shape_866},{t:this.shape_865},{t:this.shape_864},{t:this.shape_863},{t:this.shape_862},{t:this.shape_861},{t:this.shape_860},{t:this.shape_859},{t:this.shape_858},{t:this.shape_857},{t:this.shape_856}]},60).to({state:[]},10).wait(10));

	// contact
	this.instance_30 = new lib.OrangeWhiteGradientCreativePortfolioPresentation6();
	this.instance_30.setTransform(1,50,1.0036,0.9581);
	this.instance_30._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(70).to({_off:false},0).wait(10));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(933,468,1582.1999999999998,838.7);
// library properties:
lib.properties = {
	id: '2D3196A555E5AA4CB718276942161FE2',
	width: 1920,
	height: 1080,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Bitmap10.png", id:"Bitmap10"},
		{src:"images/Bitmap12.png", id:"Bitmap12"},
		{src:"images/Bitmap13.png", id:"Bitmap13"},
		{src:"images/Bitmap9.png", id:"Bitmap9"},
		{src:"images/OrangeWhiteGradientCreativePortfolioPresentation2.png", id:"OrangeWhiteGradientCreativePortfolioPresentation2"},
		{src:"images/OrangeWhiteGradientCreativePortfolioPresentation1.png", id:"OrangeWhiteGradientCreativePortfolioPresentation1"},
		{src:"images/OrangeWhiteGradientCreativePortfolioPresentation6.png", id:"OrangeWhiteGradientCreativePortfolioPresentation6"},
		{src:"images/OrangeWhiteGradientCreativePortfolioPresentation5.png", id:"OrangeWhiteGradientCreativePortfolioPresentation5"},
		{src:"images/Screenshot20260119061036.png", id:"Screenshot20260119061036"},
		{src:"images/Screenshot20260119061050.png", id:"Screenshot20260119061050"},
		{src:"images/Screenshot20260119061124.png", id:"Screenshot20260119061124"},
		{src:"images/Screenshot20260119061153.png", id:"Screenshot20260119061153"},
		{src:"images/Screenshot20260119061311.png", id:"Screenshot20260119061311"},
		{src:"images/Screenshot20260119061255.png", id:"Screenshot20260119061255"},
		{src:"images/Screenshot20260119061001.png", id:"Screenshot20260119061001"},
		{src:"images/OrangeWhiteGradientCreativePortfolioPresentation7.png", id:"OrangeWhiteGradientCreativePortfolioPresentation7"},
		{src:"images/OrangeWhiteGradientCreativePortfolioPresentation.png", id:"OrangeWhiteGradientCreativePortfolioPresentation"},
		{src:"images/Bitmap11.png", id:"Bitmap11"},
		{src:"images/OrangeWhiteGradientCreativePortfolioPresentation3.png", id:"OrangeWhiteGradientCreativePortfolioPresentation3"},
		{src:"images/Screenshot20260119061203.png", id:"Screenshot20260119061203"},
		{src:"images/OrangeWhiteGradientCreativePortfolioPresentation4.png", id:"OrangeWhiteGradientCreativePortfolioPresentation4"},
		{src:"images/Screenshot20260119061138.png", id:"Screenshot20260119061138"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['2D3196A555E5AA4CB718276942161FE2'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}			
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;			
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});			
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;			
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused){
			stageChild.syncStreamSounds();
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;