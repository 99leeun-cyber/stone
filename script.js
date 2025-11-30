// script.js

function updateCatapultImage() {
    // 1. 각 select 박스에서 현재 선택된 값을 가져옵니다.
    const leverLength = document.getElementById('leverLength').value; // 'S', 'M', 'L'
    const weight = document.getElementById('weight').value;         // 'L', 'M', 'H'
    const launchAngle = document.getElementById('launchAngle').value; // '30', '45', '60'
    const rubberCount = document.getElementById('rubberCount').value; // '2', '3', '4', '5'

    // 2. 가져온 값들을 조합하여 이미지 파일명을 생성합니다.
    // 예시: catapult_L_M_45_3.png
    const newImagePath = `images/catapult_${leverLength}_${weight}_${launchAngle}_${rubberCount}.png`;

    // 3. 이미지를 표시할 <img> 태그를 가져옵니다.
    const imageElement = document.getElementById('catapultImage');

    // 4. <img> 태그의 src 속성을 변경하여 이미지를 교체합니다.
    imageElement.src = newImagePath;
    
    // 5. alt 텍스트도 변경하여 접근성을 높입니다.
    imageElement.alt = `팔 길이: ${leverLength}, 무게: ${weight}, 각도: ${launchAngle}°, 고무줄: ${rubberCount}개 투석기`;
    
    console.log(`이미지 업데이트: ${newImagePath}`);

    // (선택 사항) 만약 해당 이미지가 존재하지 않을 경우를 대비하여 에러 처리를 할 수 있습니다.
    imageElement.onerror = () => {
        console.error(`이미지 로드 실패: ${newImagePath}`);
        // 기본 이미지로 대체하거나 에러 메시지를 표시할 수 있습니다.
        // imageElement.src = 'images/default_error.png'; 
    };
}

// 웹페이지 로드 시 초기 이미지 설정을 위해 한 번 호출합니다.
window.onload = updateCatapultImage;