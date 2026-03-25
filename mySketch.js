let sample = [];
let animation = [];
let num;
var symbolSize = 26;
var streams = [];
let angle, px, py;



function preload() {
    sample[17] = loadSound('./se0.wav');
    sample[18] = loadSound('./se1.wav');
    //sample[19] = loadSound('./se2.wav');
    sample[20] = loadSound('./se3.wav');
	  sample[21] = loadSound('./rain.wav');
	  sample[22] = loadSound('./balloon.wav');
	  //sample[6] = loadSound('./thunder.wav');
	
	  sample[0] = loadSound(' ./C2.mp3');
    sample[1] = loadSound(' ./D2.mp3');
    sample[2] = loadSound(' ./E2.mp3');
    sample[3] = loadSound(' ./F2.mp3');
    sample[4] = loadSound(' ./G2.mp3');
	  sample[5] = loadSound(' ./A2.mp3');
	  sample[6] = loadSound(' ./B2.mp3');
	  sample[7] = loadSound(' ./C3.mp3');
	  sample[8] = loadSound(' ./D3.mp3');
	  sample[9] = loadSound(' ./E3.mp3');
	
	  sample[10] = loadSound(' ./CD2.mp3');
	  sample[11] = loadSound(' ./DE2.mp3');
	  sample[12] = loadSound(' ./FG2.mp3');
	  sample[13] = loadSound(' ./GA2.mp3');
	  sample[14] = loadSound(' ./AB2.mp3');
	  sample[15] = loadSound(' ./CD3.mp3');
	  sample[16] = loadSound(' ./DE3.mp3');
	
	  sample[19] = loadSound('./130 BPM Techno Beat.wav');
	  
}

function setup() {
  createCanvas(windowWidth, windowHeight);
	background(0, 150);
	var x = 0;
  
  for (var i = 0; i <= width / symbolSize; i++) {
    var stream = new Stream();
    stream.generateSymbols(x, random(-1000, 0));
    streams.push(stream);
    x += symbolSize;
  }
  textSize(symbolSize);
}

function draw() {
    background(0, 150);
    if (animation.length > 0) {
        for (let i = 0; i < animation.length; i++) {
            animation[i].draw();
        }
    }
}


function keyTyped() {
    if (key == 'a') {
        sample[0].play();
        animation.push(new Anim_a());
    } 
    else if (key == 'b') {
        sample[1].play();
        animation.push(new Anim_b());
    } 
	  else if (key == 'c') {
        sample[1].play();
        animation.push(new Anim_c());
    } 
	else if (key == 'd') {
        sample[2].play();
        animation.push(new Anim_d());
    } 
	else if (key == 'e') {
        sample[1].play();
        animation.push(new Anim_e());
    } 
    else if (key == 'f') {
        sample[3].play();
        animation.push(new Anim_f());
    }
	else if (key == 'g') {
        sample[4].play();
        animation.push(new Anim_g());
    } 
	else if (key == 'h') {
        sample[5].play();
        animation.push(new Anim_h());
    } 
	else if (key == 'i') {
        sample[22].play();
        animation.push(new Anim_i());
    } 
	else if (key == 'j') {
        sample[6].play();
        animation.push(new Anim_j());
    } 
	else if (key == 'k') {
        sample[7].play();
        animation.push(new Anim_k());
    } 
	else if (key == 'l') {
        sample[8].play();
        animation.push(new Anim_l());
    } 
	else if (key == 'm') {
        sample[4].play();
        animation.push(new Anim_m());
    }
	else if (key == 'n') {
        sample[1].play();
        animation.push(new Anim_n());
    } 
	else if (key == 'o') {
        sample[1].play();
        animation.push(new Anim_o());
    } 
	else if (key == 'p') {
        sample[19].play();
        animation.push(new Anim_p());
    } 
	else if (key == 'q') {
        sample[1].play();
        animation.push(new Anim_q());
    } 
	else if (key == 'r') {
        sample[21].play();
        animation.push(new Anim_r());
    } 
	else if (key == 's') {
        sample[1].play();
        animation.push(new Anim_s());
    } 
	else if (key == 't') {
        sample[1].play();
        animation.push(new Anim_t());
    } 
	else if (key == 'u') {
        sample[1].play();
        animation.push(new Anim_u());
    } 
    if(animation.length > 3){
        animation.splice(1, 1);
    }
}


	
class Anim_a {
    constructor() {
        this.x = width / 2;
        this.y = height / 2;
        this.diameter = 0;
        this.speed = round(random(17, 20));
			
			 
        this.angle = round(random(0, PI*2));
          
    }
    draw() {
			  this.px = this.x + sin(this.angle) * this.diameter / 2;
        this.py = this.y - cos(this.angle) * this.diameter / 2;
			  push();
        fill(0);
			  strokeWeight(10);
        stroke(0, 127, 255);
        ellipse(this.x, this.y, this.diameter,
        this.diameter);
			  noStroke();
			  fill(frameCount%255, 0, 200);
			  ellipse(this.px, this.py, 30, 30);
        this.diameter += this.speed;
		  	
			
			pop();
    }
}

class Anim_b {
    constructor() {
			frameRate(60);
			 this.locationX = width / 2;
       this.locationY = height / 2;
       this.velocityX = random(-10, 10);
       this.velocityY = random(-10, 10);
			this.coleur = [1, 2, 3, 4, 5, 6, 7];
      this.seven = shuffle(this.coleur);
    }
    draw() {
			
      this.locationX = this.locationX + this.velocityX;
      this.locationY = this.locationY + this.velocityY;
      
       if (this.seven[0] == 1) {fill(255, 0, 0);} 
        if (this.seven[0] == 2) {fill(255, 127, 0);} 
        if (this.seven[0] == 3) {fill(255, 255, 0);} 
        if (this.seven[0] == 4) {fill(0, 255, 0);} 
        if (this.seven[0] == 5) {fill(0, 0, 255);} 
        if (this.seven[0] == 6) {fill(75, 0, 130);} 
        if (this.seven[0] == 7) {fill(148, 0, 211);} 
      rect(this.locationX, this.locationY, 20, 20); 

      if (this.locationX < 0 || this.locationX > width-10) {
          this.velocityX = this.velocityX * -1;
      }
      if (this.locationY < 0 || this.locationY > height-10) {
         this.velocityY = this.velocityY * -1;
      } 
    }
}

class Anim_c {
    constructor() {
			this.xspacing = 16;
      this.theta = 0.0; 
      this.amplitude = 75.0;
      this.period = 500.0;
			this.w = width + 16;
     this.dx = (TWO_PI / this.period) * this.xspacing;
     this.yvalues = new Array(floor(this.w / this.xspacing));
			frameCount = 0;
    }
    draw() {
			this.theta += 0.02;
      this.x = this.theta;
			
			if (frameCount < 150) {
      for (let i = 0; i < this.yvalues.length; i++) {
        this.yvalues[i] = sin(this.x) * this.amplitude;
        this.x += this.dx;
	   }
		 noStroke();
     fill(random(0, 255));
 
    for (let x = 0; x < this.yvalues.length; x++) {
      rect(x * this.xspacing, height / 2 + this.yvalues[x], 16, 16);
   }
			}
  }
}

class Anim_d {
	constructor() {
		this.rotate = 0;
		this.size = 0;
		this.speed = 50;
	}
	draw() {
		push();
		fill(255, 255, 0);
		noStroke();
		translate(width / 2, height / 2);
		rotate(radians(this.rotate));
		rectMode(CENTER);
		rect(0, 0, this.size, this.size);
		pop();
		this.rotate += this.speed;
		this.size += this.speed;
 }
}

class Anim_e {
    constructor() {
      this.x = width / 2;
      this.y = height / 2;
			this.speed = 5;
      this.diameter = 0;
    }
    draw() {
			background(0, 150);
      noStroke();
		  fill(255);
			this.count = frameCount-90;
			this.px = this.x + sin(this.count) * this.diameter + random(-10, 10);
			this.py = this.y - cos(this.count) * this.diameter + random(-10, 10);
			ellipse(this.px,  this.py, 10, 100);
			ellipse(this.px,  this.py, 100, 10);
		  this.angle++
			this.diameter += this.speed;
    }
}

class Anim_f {
	constructor() {
		this.bgColor = 255;
		this.speed = -2;
		
	}
	draw() {
		noStroke();
	  fill(this.bgColor);
		rect(0, 0, width, height);
		this.bgColor += this.speed;
	}
}

class Anim_g {
	constructor() {
		this.speed = random(10, 20);
		this.x = width/2;
		this.y = -100;
		this.px =[];
		this.py = [];
		this.r = 0;
		this.regularArr = [10, 20, 30, 40, 60];
    this.num = shuffle(this.regularArr);
	}
	draw() {
		noStroke();
		if (this.y <= height/2) {
	    fill(255);
		  ellipse(this.x, this.y, 20, 20);
		  this.y += this.speed;
		}
		else {
			for (var i = 0; i <=360; i+=this.num[0]) {
				push();
				translate(width/2, height/2);
			  this.px[i] = sin(radians(i)) * this.r; 
        this.py[i] = cos(radians(i)) * this.r;
				fill(random(0, 255));
				ellipse(this.px[i], this.py[i], 20, 20);
				pop();
		  }
			this.r += 10;
		}
	}
}

class Anim_h {
	  constructor() {
		frameCount = 0;
	}
	draw() {
		//if (frameCount <= 300) {
		//background(0);
		//background(0, 150);
		push();
   rotate(PI);
   translate(-width, -height);
  
  streams.forEach(function(stream) {
    stream.renderH();
    }); 
		pop();
		}
	//}
}

class Anim_i {
	  constructor() {
		frameCount = 0;
	}
	draw() {
		//if (frameCount <= 300) {
		//background(0);
		//background(0, 150);
		push();
   rotate(PI);
   translate(-width, -height);
  
  streams.forEach(function(stream) {
    stream.renderB();
    }); 
		pop();
		}
	//}
}

class Anim_j {
	  constructor() {
		frameCount = 0;
	}
	draw() {
		//if (frameCount <= 300) {
		//background(0);
		//background(0, 150);
		
  
  streams.forEach(function(stream) {
    stream.renderTh();
    }); 
		
		}
	//}
}

class Anim_k {
	constructor() {
		this.px = [];
		this.width = 10;
		this.num = round(random(4, 10));
		this.bgColor = 255;
		for (var i = 0; i <= width; i += width/this.num) {
        this.px[i] = i;
			
		}
	}
	draw() {
		for (var i = 0; i <= width; i += width/this.num) {
			noStroke();
			
			fill(255);
		  rect(this.px[i], 0, this.width, height);
		}
		this.width += 5;
	}
}

class Anim_l {
	constructor() {
		  this.height = height + 10;
			this.xspacing = 16;
      this.theta = 0; 
      this.amplitude = 75.0;
      this.period = 500.0;
			this.w = width + 16;
     this.dx = (TWO_PI / this.period) * this.xspacing;
     this.yvalues = new Array(floor(this.w / this.xspacing));
			frameCount = 0;
    }
    draw() {
			this.theta += random(0.05, 0.1);
      this.x = this.theta;
			
			if (frameCount < 150) {
      for (let i = 0; i < this.yvalues.length; i++) {
        this.yvalues[i] = sin(this.x) * this.amplitude;
        this.x += this.dx;
	   }
		 push();
    beginShape();
    for (let x = 0; x <= this.yvalues.length; x++) {
			noFill();
			stroke(255);
			strokeWeight(3);
			vertex(0 * this.xspacing, this.height + this.yvalues[0]);
      vertex(x * this.xspacing, this.height + this.yvalues[x]);
			
   }
				endShape();
				pop();
				this.height -= 10;
			}
			
		
  }
}

class Anim_m {
	  constructor() {
		frameCount = 0;
	}
	draw() {
		//background(0);
		if (frameCount <= 500) {
		//background(0, 150);
    streams.forEach(function(stream) {
    stream.render();
    }); 
		}
	}
}

class Anim_n {
	constructor() {
		this.bgColor = 0;
		this.bgColor2 = 150;
		this.height = 0;
		this.width = width/2;
		this.width2 = width/2;
		frameCount = 0;
		
	}
	draw() {
		background(this.bgColor, this.bgColor2);
		noStroke();
		
		fill(100, 127, 200);
		ellipse(this.width, height/2, 200, 200, 127);
		fill(0, 127, 255);
		ellipse(this.width2, height/2, 100, 100);
		fill(0);
		beginShape();
		vertex(0, this.height-height);
		vertex(0, this.height);
		quadraticVertex(width/2, this.height-height, width, this.height);
		vertex(width, this.height-height);
		endShape();
		push();
		translate(width, height);
		rotate(PI);
		beginShape();
		vertex(0, this.height-height);
		vertex(0, this.height);
		quadraticVertex(width/2, this.height-height, width, this.height);
		vertex(width, this.height-height);
		endShape();
		pop();
		this.bgColor += 10;
		if (this.height <= height-100) {this.height += 20;}
		if (frameCount >= 50 && frameCount <= 100 && this.width <= width*3/5) {
			  this.width += 20; this.width2 += 22;
		}
		if (frameCount >= 100 && frameCount <= 150 && this.width >= width*2/5) {
			  this.width -= 20; this.width2 -= 22;
		}
		if (frameCount >= 150 && this.width <= width/2) {
			  this.width += 20; this.width2 += 22;
		}
  }
}

class Anim_o {
	constructor() {
  createCanvas(windowWidth, windowHeight);
  this.a = 100;
  this.b = 150;
	this.px = [];
	this.py = [];
  this.n = 5;
  this.x = 0;
  this.y = 0;
  this.di = 0;
	frameCount = 0;
}

draw() {
  this.d = this.di + random(this.a, this.b);
  background(0, 150);
  push();
  fill(255, 255, 255, 150);
  noStroke();
  translate(width/2, height/2);
  rotate(random(0, PI*2));
  beginShape();
  
  for (let i = 0; i < this.n+6; i++) {
    this.angle = TWO_PI / this.n * i;
    this.px[i] = this.x + sin(this.angle) * this.d / 2;
    this.py[i] = this.y - cos(this.angle) * this.d / 2;
    
    if (i % 2 == 0) {vertex(this.px[i], this.py[i], 0);}
    
  }
  
  endShape();
  pop();
  if (frameCount < 100) {this.di += 5;}
  else if (this.di >= 0) {
    this.di -= 5; 
    if (this.di == 0) {
      this.a = 0; this.b = 0;
    }
  }
}
}

class Anim_p {
	constructor() {
		this.angle = 0;
		this.height = 0;
	}
	draw() {
		push();
		translate(width/2, height/2);
		rotate(this.angle);
		triangle(0, 0, -2.5, this.height, 2.5, this.height);
		this.height += 10;
		this.angle += round(random(1, 10));
		pop();
	}
}

class Anim_q {
	constructor() {
		this.px = [];
		this.width = 10;
		this.num = round(random(4, 10));
		this.bgColor = 0;
		for (var i = 0; i <= width; i += width/this.num) {
        this.px[i] = i;
			
		}
	}
	draw() {
		background(this.bgColor);
		for (var i = 0; i <= width; i += width/this.num) {
			fill(255, 100);
			beginShape();
		  vertex(this.px[i], 0);
			quadraticVertex(this.width, height/2, this.px[i], height);
			endShape();
		}
		this.width += 5;
		this.bgColor += 5;
	}
}

class Anim_r {
        constructor() {
		frameCount = 0;
	}
	draw() {
		//if (frameCount <= 300) {
		//background(0);
		//background(0, 150);
    streams.forEach(function(stream) {
    stream.renderR();
    }); 
		}
	//}
}

class Anim_s {
    constructor() {
        this.width = 0;
        this.vel = 80;
    }
    draw() {
        noStroke();
        fill(255, 0, 0);
        rectMode(CORNER);
        rect(0, 0, this.width, height);
        this.width += this.vel;
    }
}

class Anim_t {
	constructor() {
		frameCount = 0;
	}
	draw() {
	  if (frameCount <= 200) {
	    push();
      background(0, 150);
      //rotate(PI);
      //translate(-width, -height);
      //rotate(PI/2);
      //translate(0, -height);
  
      translate(width/2, height);
      rotate(-PI/2);
  
      streams.forEach(function(stream) {
        stream.renderT();
      }); 
	    translate(width/2, 0);
	    rotate(PI);
  
      streams.forEach(function(stream) {
        stream.renderT();
      }); 
      pop();
	  }
  }
}

class Anim_u {
	constructor() {
	}
	draw() {
		if (frameCount <= 300) {
            background(0, 150);
            streams.forEach(function(stream) {
              stream.renderU();
            }); 
		}
  }
}

function Symbol1(x, y, speed, first) {
  this.x = x;
  this.y = y;
  //this.speed = speed;
  this.switchInterval = round(random(2, 20)); 
  this.first = first;
  
  this.setToRandomSymbol = function() {
    if (frameCount % this.switchInterval == 0) {
      var num = round(random(0, 5)) == 1;
			var num2 = round(random(0, 5)) == 1;
      if (num) {
        this.value = String.fromCharCode(
          0xFF10 + round(random(0, 9))
          );
      }
			else if (num2) {
				this.value = String.fromCharCode(
          0xFF10 + round(random(0, 9))
          );
			}
      else {
        this.value = String.fromCharCode(
          0x30A0 + round(random(0, 96))
        );
      }
    }
  }
  
  this.rain = function() {
    if (this.y >= height) {
      this.y = 0;
    }
    else {
      this.y += speed;
    }
  }
}

function Stream() {
  this.symbols = [];
  this.totalSymbols = round(random(5, 30));
  let speed = random(5, 10);
  
  this.generateSymbols = function(x, y) {
    var first = round(random(0, 3)) == 1;
    for (var i = 0; i <= this.totalSymbols; i++) {
      symbol = new Symbol1(x, y, speed, first);
      symbol.setToRandomSymbol();
      this.symbols.push(symbol);
      y -= symbolSize;
      first = false;
    }
  }
  
  this.render = function() {
    this.symbols.forEach(function(symbol) {
      if (symbol.first) {
        fill(180, 255, 180);
      }
      else {
        fill(0, 255, 70);
      }
      text(symbol.value, symbol.x, symbol.y);
      symbol.rain();
      symbol.setToRandomSymbol();
    });
  }
	
	this.renderR = function() {
    this.symbols.forEach(function(symbol) {
      if (symbol.first) {
        //fill(180, 255, 180);
        fill(50, 200, 255, 200);
        stroke(0);
        push();
        translate(symbol.x, symbol.y);
        beginShape();
        vertex(0,-25);
        quadraticVertex(15, 0, 0, 2);
        quadraticVertex(-15,0, 0, -25);
        endShape(CLOSE);
        pop();
      }
      else {
        fill(0, 255, 70);
        fill(0, 200, 255);
        ellipse(symbol.x, symbol.y, random(0, 10), random(0, 20));
      }
      //text(symbol.value, symbol.x, symbol.y);
      //ellipse(symbol.x, symbol.y, random(0, 20), random(0, 20));
      //rectMode(CENTER);
      //rect(symbol.x, symbol.y, random(0, 20), random(0, 20));
      
      
      symbol.rain();
      symbol.setToRandomSymbol();
    });
  }
	
	this.renderH = function() {
    this.symbols.forEach(function(symbol) {
      //rotate(round(random(0, PI*2)));
			this.sides = 6;
      if (symbol.first) {
        //fill(180, 255, 180);
        noFill();
        //stroke(50, 200, 255, 200);
        stroke(255, 0, 0);
        //stroke(0);
        ngon(this.sides, 0, 0, 20, symbol);
      }
      else {
        //fill(0, 255, 70);
        //fill(0);
        //stroke(0, 200, 255);
        fill(255, 0, 0);
        ngon(this.sides, 0, 0, round(random(0, 10)), symbol);
      }
      //text(symbol.value, symbol.x, symbol.y);
      //ellipse(symbol.x, symbol.y, random(0, 20), random(0, 20));
      //rectMode(CENTER);
      //rect(symbol.x, symbol.y, random(0, 20), random(0, 20));
      
      
      symbol.rain();
      symbol.setToRandomSymbol();
    });
  }
	
	this.renderB = function() {
    this.symbols.forEach(function(symbol) {
      
      //rotate(round(random(0, PI*2)));
      if (symbol.first) {
        this.coleur = [1, 2, 3, 4, 5, 6, 7];
  this.seven = shuffle(this.coleur);
        //fill(180, 255, 180);
        //fill(0);
        //stroke(50, 200, 255, 200);
        //fill(255, 0, 0);
        //stroke(0);
        //ngon(sides, 0, 0, 20, symbol);
        if (this.seven[0] == 1) {fill(255, 0, 0);} 
        if (this.seven[0] == 2) {fill(255, 127, 0);} 
        if (this.seven[0] == 3) {fill(255, 255, 0);} 
        if (this.seven[0] == 4) {fill(0, 255, 0);} 
        if (this.seven[0] == 5) {fill(0, 0, 255);} 
        if (this.seven[0] == 6) {fill(75, 0, 130);} 
        if (this.seven[0] == 7) {fill(148, 0, 211);} 
        push();
        translate(symbol.x, symbol.y);
        beginShape();
        vertex(0, 0);
        quadraticVertex(30, 28, 0, 36);
        quadraticVertex(-30, 28, 0, 0);
        endShape(CLOSE);
        triangle(0, 0, 5, -5, -5, -5);
        pop();
      }
      else {
        push();
        //fill(0, 255, 70);
        fill(0);
        //stroke(0, 200, 255);
        stroke(255);
        //ngon(sides, 0, 0, round(random(0, 10)), symbol);
        line(symbol.x, symbol.y, symbol.x, symbol.y+10);
        pop();
      }
      //text(symbol.value, symbol.x, symbol.y);
      //ellipse(symbol.x, symbol.y, random(0, 20), random(0, 20));
      //rectMode(CENTER);
      //rect(symbol.x, symbol.y, random(0, 20), random(0, 20));
      
      
      symbol.rain();
      symbol.setToRandomSymbol();
    });
  }
	
	  this.renderTh = function() {
    this.symbols.forEach(function(symbol) {
      
        push();
        translate(symbol.x, symbol.y);
        noFill();
        strokeWeight(2);
        stroke(random(200, 255), 200, 0, 100);
        beginShape();
        vertex(0, -10);
        vertex(random(-5, 10), 10);
        vertex(random(-10, 5), 30);
        vertex(0, 50);
        endShape();
        pop();
      
      //text(symbol.value, symbol.x, symbol.y);
      //ellipse(symbol.x, symbol.y, random(0, 20), random(0, 20));
      //rectMode(CENTER);
      //rect(symbol.x, symbol.y, random(0, 20), random(0, 20));
      
      
      symbol.rain();
      symbol.setToRandomSymbol();
    });
  }
	
	this.renderT = function() {
    this.symbols.forEach(function(symbol) {
      //rotate(round(random(0, PI*2)));
			this.sides = 3;
      if (symbol.first) {
        //fill(180, 255, 180);
        fill(0);
        //stroke(50, 200, 255, 200);
        stroke(255);
        //stroke(0);
        ngon2(sides, 0, 0, 20, symbol);
      }
      else {
        //fill(0, 255, 70);
        fill(0);
        //stroke(0, 200, 255);
        stroke(255);
        ngon2(sides, 0, 0, round(random(0, 10)), symbol);
      }
      //text(symbol.value, symbol.x, symbol.y);
      //ellipse(symbol.x, symbol.y, random(0, 20), random(0, 20));
      //rectMode(CENTER);
      //rect(symbol.x, symbol.y, random(0, 20), random(0, 20));
      
      
      symbol.rain();
      symbol.setToRandomSymbol();
    });
  }
	
	this.renderU = function() {
    this.symbols.forEach(function(symbol) {
			push();
      rotate(round(random(0, PI*2)));
      if (symbol.first) {
        //fill(180, 255, 180);
        //fill(0);
        //stroke(50, 200, 255, 200);
        fill(255);
        //stroke(0);
        ellipse(symbol.x, symbol.y, 20, 20);
      }
      else {
        //fill(0, 255, 70);
        //fill(0);
        //stroke(0, 200, 255);
        noStroke();
        fill(255);
        ellipse(symbol.x, symbol.y, round(random(0, 10)), round(random(0, 10)));
        
      }
      //text(symbol.value, symbol.x, symbol.y);
      //ellipse(symbol.x, symbol.y, random(0, 20), random(0, 20));
      //rectMode(CENTER);
      //rect(symbol.x, symbol.y, random(0, 20), random(0, 20));
      
      
      symbol.rain();
      symbol.setToRandomSymbol();
			pop();
    });
  }
}

function ngon(n, x, y, d, symbol) {
  push();
  translate(symbol.x, symbol.y);
  rotate(0);
  beginShape();
  for (let i = 0; i < n + 1; i++) {
    angle = TWO_PI / n * i;
    px = x + sin(angle) * d / 2;
    py = y - cos(angle) * d / 2;
    vertex(px, py, 0);
  }
  endShape();
  pop();
}

function ngon2(n, x, y, d, symbol) {
  push();
  translate(symbol.x, symbol.y);
  rotate(PI);
  beginShape();
  for (let i = 0; i < n + 1; i++) {
    angle = TWO_PI / n * i;
    px = x + sin(angle) * d / 2;
    py = y - cos(angle) * d / 2;
    vertex(px, py, 0);
  }
  endShape();
  pop();
}