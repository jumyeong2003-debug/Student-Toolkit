
// 결과 변경 애니메이션
function animateText(element, text) {
  element.textContent = text;

  element.classList.remove("flash");

  void element.offsetWidth;

  element.classList.add("flash");
}


// 01. 클릭 이벤트

function change() {
  animateText(
    document.getElementById("hello"),
    "나다!"
  );
}

document.querySelector("#btn")
  .addEventListener("click", function() {

    animateText(
      document.getElementById("hello"),
      "클릭했습니다!"
    );

  });

document.querySelector("#event")
  .addEventListener("click", function() {

    animateText(
      document.getElementById("hello"),
      "h2 event를 클릭했습니다!"
    );

  });


// 02. 입력값 자동 출력

let input = document.querySelector("#nameInput");

input.addEventListener("input", function() {

  let name = input.value.trim();
  let result = document.querySelector("#result");

  if (name === "") {
    animateText(result, "당신의 이름을 기다리고 있어요.");
  } else {
    animateText(result, `안녕하세요, ${name}님!`);
  }

});


// 03. 글자 수 계산기

let input2 = document.querySelector("#myText");
let progressBar = document.querySelector("#progressBar");

input2.addEventListener("input", function() {

  let length = input2.value.length;
  let count = document.querySelector("#count");

  let percent = Math.min((length / 30) * 100, 100);

  progressBar.style.width = `${percent}%`;

  if (length >= 30) {

    count.textContent = `${length}글자 · 30자 이상입니다!`;

    count.style.color = "#fda4af";
    count.style.borderColor = "#fb7185";

    progressBar.style.background =
      "linear-gradient(90deg, #f472b6, #fb7185)";

  } else {

    count.textContent = `${length}글자 / 30글자`;

    count.style.color = "#a5f3fc";
    count.style.borderColor = "#67e8f9";

    progressBar.style.background =
      "linear-gradient(90deg, #a78bfa, #67e8f9)";

  }

});


// 04. 엔터키 입력 이벤트

let input3 = document.querySelector("#enterInput");

input3.addEventListener("keydown", function(event) {

  if (event.key === "Enter" && !event.isComposing) {

    let value = input3.value.trim();

    if (value !== "") {

      animateText(
        document.querySelector("#enterResult"),
        `✓ ${value}`
      );

      input3.value = "";

    }

  }

});


// 05. 체크박스

let agree = document.querySelector("#agree");

agree.addEventListener("change", function() {

  let result = document.querySelector("#agreeResult");

  if (agree.checked) {

    animateText(result, "✓ 동의했습니다.");

    result.style.color = "#86efac";
    result.style.borderColor = "#4ade80";

  } else {

    animateText(result, "동의하지 않았습니다.");

    result.style.color = "#a5f3fc";
    result.style.borderColor = "#67e8f9";

  }

});


// 06. 라디오 버튼

let radios = document.querySelectorAll(
  'input[name="speed"]'
);

for (let radio of radios) {

  radio.addEventListener("change", function() {

    if (radio.checked) {

      animateText(
        document.querySelector("#radioResult"),
        `분당 ${radio.value}자`
      );

    }

  });

}


// 07. 발표 속도 선택

let speed = document.querySelector("#speed");

speed.addEventListener("change", function() {

  animateText(
    document.querySelector("#selectResult"),
    `분당 ${speed.value}자`
  );

});