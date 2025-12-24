function add() { alert("Addition Result: " + (5 + 3)); }
function sub() { alert("Subtraction Result: " + (10 - 4)); }
function mul() { alert("multiply result:   "+(9 * 3));  }
function div() {alert("divide result:     "+(10  /5));  }

function increment() {
  var a = 10; ++a;
  alert("The value of ++a is: " + a);
}
function increment2() {
  var a = 11;
  var b = a++;
  alert("The value of a++ is: " + b + "\nNow it is: " + a);
}


function decrement() {
  var a = 12; --a;
  alert("The value of --a is: " + a);
}
function decrement2() {
  var a = 11; var b = a--;
  alert("The value of a-- is: " + b + "\nNow it is: " + a);
}



function showOutput() {
  var a = 2, b = 1;
  alert("Initial Values:\na = " + a + "\nb = " + b);
  var step1 = --a;
  alert("Step 1: --a\nValue = " + step1 + "\na = " + a + ", b = " + b);
  var step2 = a - --b;
  alert("Step 2: --a - --b\nValue = " + step2 + "\na = " + a + ", b = " + b);
  var step3 = step2 + ++b;
  alert("Step 3: --a - --b + ++b\nValue = " + step3 + "\na = " + a + ", b = " + b);
  var result = step3 + b--;
  alert("Step 4: --a - --b + ++b + b--\nFinal Result = " + result +
        "\nFinal a = " + a + "\nFinal b = " + b);
}