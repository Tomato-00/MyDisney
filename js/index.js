// 轮播图功能
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('.slider-container img');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentIndex = 0;

    function showImage(index) {
        // 移除所有active类
        images.forEach(img => img.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // 添加新的active类
        images[index].classList.add('active');
        dots[index].classList.add('active');
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }

    // 点击指示点切换图片
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            showImage(currentIndex);
        });
    });

    // 点击按钮切换图片
    prevBtn.addEventListener('click', prevImage);
    nextBtn.addEventListener('click', nextImage);

    // 自动播放
    setInterval(nextImage, 2000);

    // 新闻轮播功能 - 匀速滚动版本
    const newsContainer = document.querySelector('.news-slider-container');
    const newsImages = newsContainer.querySelectorAll('img');
    let currentPosition = 0;
    const imageWidth = 500; // 图片宽度
    const scrollSpeed = 5; // 滚动速度（每次移动8像素）
    const frameRate = 30; // 每秒执行30次

    function smoothScroll() {
        currentPosition -= scrollSpeed;
        
        // 当滚动到最后一张图片前的位置时
        if (currentPosition <= -(imageWidth * (newsImages.length - 1))) {
            // 立即重置到开始位置
            currentPosition = 0;
        }
        
        newsContainer.style.transform = `translateX(${currentPosition}px)`;
    }

    // 使用setInterval实现匀速滚动
    setInterval(smoothScroll, 1000/frameRate);
}); 