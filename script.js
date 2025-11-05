document.addEventListener('DOMContentLoaded', () => {

    // --- [섹션 1: 팝업 박스 로직] ---
    
    const popupTriggers = document.querySelectorAll('.popup-trigger');
    const closeButtons = document.querySelectorAll('.close-button');

    popupTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const targetId = trigger.getAttribute('data-popup-target');
            const targetPopup = document.querySelector(targetId);
            if (targetPopup) {
                targetPopup.classList.add('show');
            } else {
                console.error(`오류: ${targetId} 팝업 박스를 찾을 수 없습니다.`);
            }
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetPopup = button.closest('.popup-box');
            if (targetPopup) {
                targetPopup.classList.remove('show');
            }
        });
    });


    // --- [섹션 2: 타임라인 버튼 로직] ---
    
    const timelineBtn1910 = document.getElementById('timeline-box-1');
    const timelineBtn1920 = document.getElementById('timeline-box-2');
    const timelineBtn1930 = document.getElementById('timeline-box-3');
    const images1920s = document.getElementById('images-1920s-container');
    const images1930s = document.getElementById('images-1930s-container');

    if (timelineBtn1910 && timelineBtn1920 && timelineBtn1930 && images1920s && images1930s) {
        timelineBtn1920.addEventListener('click', () => {
            images1920s.classList.add('visible');
            images1930s.classList.remove('visible');
        });
        timelineBtn1910.addEventListener('click', () => {
            images1920s.classList.remove('visible');
            images1930s.classList.remove('visible');
        });
        timelineBtn1930.addEventListener('click', () => {
            images1920s.classList.add('visible');
            images1930s.classList.add('visible');
        });
    } else {
        console.error("오류: 타임라인 버튼 또는 이미지 컨테이너를 찾을 수 없습니다.");
    }
    

    // --- [섹션 3: (수정) 랜덤 이미지 *클릭* 로직] ---

    // (✅ 여기에 10개의 Imgur URL을 채워넣으세요!)
    const randomImagesPool = [
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_1.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_2.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_3.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_4.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_5.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_6.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_7.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_8.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_9.png",
        "https://raw.githubusercontent.com/yoonj1yae/my-website/main/random_image_10.png",
    ];

    // 1. 필요한 요소를 찾습니다.
    const allCirclesNodeList = document.querySelectorAll('[id^="circle"]'); 
    const hoverBox = document.getElementById('hover-image-box');
    const hoverImage = document.getElementById('hover-image-preview');

    if (!hoverBox || !hoverImage || allCirclesNodeList.length === 0) {
        console.error("오류: 랜덤 호버 요소를 찾을 수 없습니다. (index.html에 hover-image-box가 빠졌는지 확인하세요)");
        return; 
    }

    // 2. [수정] 원(Circle)을 클릭했을 때 실행할 함수
    const showRandomImageOnClick = (e) => {
        // (중요) 이 클릭이 배경(document)으로 전파되어 
        // 바로 닫히는 것을 막습니다.
        e.stopPropagation(); 

        // 2-1. 10개 이미지 중 랜덤으로 1개 선택
        const randomIndex = Math.floor(Math.random() * randomImagesPool.length);
        const randomSrc = randomImagesPool[randomIndex];
        
        // 2-2. 프리뷰 박스의 이미지 소스를 랜덤 이미지로 변경
        hoverImage.src = randomSrc;
        
        // 2-3. 박스 위치를 현재 *클릭* 위치 기준으로 업데이트
        hoverBox.style.left = (e.clientX + 15) + 'px';
        hoverBox.style.top = (e.clientY + 15) + 'px';

        // 2-4. 박스를 보여줌
        hoverBox.style.display = 'block';
    };

    // 3. [추가] 배경(document)을 클릭했을 때 실행할 함수
    const hideRandomImage = () => {
        hoverBox.style.display = 'none'; // 박스 숨기기
    };

    // 4. [추가] 팝업 박스 자체를 클릭했을 때 닫히지 않도록 전파 막기
    hoverBox.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // 5. 44개의 모든 원에서 circle1~5, 43, 44를 "제외"한 원들에만 
    //    'click' 이벤트 리스너를 부착합니다.
    const excludeIds = ['circle1', 'circle2', 'circle3', 'circle4', 'circle5', 'circle43', 'circle44'];
    
    const targetCircles = Array.from(allCirclesNodeList).filter(circle => {
        return !excludeIds.includes(circle.id);
    });

    // 필터링된 원(circle6 ~ circle42)에만 이벤트 부착
    targetCircles.forEach(circle => {
        // 👇 'mouseover', 'mouseout', 'mousemove' 대신 'click' 하나만 사용
        circle.addEventListener('click', showRandomImageOnClick); 
    });
    
    // 6. [추가] 배경(document) 어디든 클릭하면 팝업을 닫도록 설정
    document.addEventListener('click', hideRandomImage);
    
}); // 👈 DOMContentLoaded가 여기서 닫힙니다.
