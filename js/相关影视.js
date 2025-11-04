// 角色信息数据
const characterInfo = {
    'miqi': {
        name: '米奇',
        description: '米奇老鼠是华特·迪士尼及其公司创造的一个卡通形象，于1928年11月18日首次公开露面。米奇不仅是迪士尼动画片中最重要的角色，更是华特·迪士尼公司的标志性吉祥物。',
        year: '1928年'
    },
    'mini': {
        name: '米妮',
        description: '米妮老鼠是米奇的女朋友，她优雅、时尚，喜欢打扮。米妮与米奇一样都是迪士尼最早期的动画角色之一，深受全球观众的喜爱。',
        year: '1928年'
    },
    'xinba': {
        name: '辛巴',
        description: '辛巴是动画电影《狮子王》的主角，是荣耀国的王子。他经历了失去父亲、逃离家园、成长蜕变，最终回归荣耀国夺回王位的故事。',
        year: '1994年'
    },
    'jack': {
        name: '杰克船长',
        description: '杰克·斯派洛船长是《加勒比海盗》系列电影中的主角，由约翰尼·德普饰演。他机智、狡猾，常常能在危险中化险为夷。',
        year: '2003年'
    },
    'elsa': {
        name: '艾莎',
        description: '艾莎是动画电影《冰雪奇缘》的主角之一，阿伦戴尔王国的女王。她拥有操控冰雪的魔法，经历了自我接纳和与妹妹重归于好的感人故事。',
        year: '2013年'
    },
	'judy': {
	        name: '朱迪·霍普斯',
	        description: '朱迪是动画电影《疯狂动物城》的主角之一，是一只充满理想和正义感的兔子警官。她凭借聪明才智和不懈努力，打破偏见，成为动物城的英雄。',
	        year: '2016年'
	    },
	    'huiduniang': {
	        name: '灰姑娘',
	        description: '灰姑娘是迪士尼经典动画《灰姑娘》的主角。她善良、坚韧，最终在仙女教母的帮助下实现梦想，获得幸福生活。',
	        year: '1950年'
	    },
	    'tang': {
	        name: '唐老鸭',
	        description: '唐老鸭是迪士尼最著名的卡通角色之一，以脾气急躁但心地善良著称。他与米奇、米妮等角色一同出现在众多动画中。',
	        year: '1934年'
	    },
	    'daisy': {
	        name: '黛丝鸭',
	        description: '黛丝是唐老鸭的女朋友，优雅自信，性格活泼。她与唐老鸭经常一起出现在动画和漫画中，是迪士尼的重要角色。',
	        year: '1940年'
	    },
		'steel': {
		        name: '钢铁侠',
		        description: '钢铁侠，本名托尼·斯塔克，是漫威电影宇宙中的超级英雄，由小罗伯特·唐尼饰演。他是天才发明家和企业家，凭借高科技战甲成为拯救世界的超级英雄，是复仇者联盟的核心成员之一。钢铁侠以幽默、智慧和牺牲精神深受全球影迷喜爱。',
		        year: '2008年'
		    },
		'weini': {
		        name: '小熊维尼',
		        description: '小熊维尼是一只可爱的、喜欢吃蜂蜜的熊。他与他的朋友们在百亩森林中经历了许多温馨有趣的故事，是迪士尼最温暖治愈的角色之一。',
		        year: '1966年'
		    },
		'piglet': {
			name: '小猪皮杰',
			description: '皮杰是小熊维尼的好朋友，性格胆小但非常忠诚和善良。虽然常常害怕，但在朋友需要时总能鼓起勇气。',
			year: '1966年'
		},
		'basi': {
		        name: '巴斯光年',
		        description: '巴斯光年是《玩具总动员》系列中的主角之一，是一名勇敢无畏的太空骑警玩具。他与胡迪等玩具伙伴一起经历了许多冒险故事。',
		        year: '1995年'
		}
};

// 创建弹窗
function createModal() {
    const modal = document.createElement('div');
    modal.className = 'character-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-button">&times;</span>
            <h2 id="modal-title"></h2>
            <p id="modal-year"></p>
            <p id="modal-description"></p>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

// 初始化弹窗事件
function initializeModal() {
    const modal = createModal();
    const closeButton = modal.querySelector('.close-button');
    
    // 点击关闭按钮关闭弹窗
    closeButton.onclick = () => {
        modal.style.display = 'none';
    };
    
    // 点击弹窗外部关闭弹窗
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
    
    return modal;
}

// 显示角色信息
function showCharacterInfo(characterId) {
    const modal = document.querySelector('.character-modal') || initializeModal();
    const info = characterInfo[characterId];
    
    if (info) {
        document.getElementById('modal-title').textContent = info.name;
        document.getElementById('modal-year').textContent = `首次登场：${info.year}`;
        document.getElementById('modal-description').textContent = info.description;
        modal.style.display = 'flex';
    }
}

// 为所有角色图片添加点击事件
document.addEventListener('DOMContentLoaded', () => {
    const characterImages = document.querySelectorAll('.character img');
    characterImages.forEach(img => {
        const src = img.src;
        const characterId = src.split('/').pop().split('.')[0];
        img.addEventListener('click', (e) => {
            e.preventDefault();
            showCharacterInfo(characterId);
        });
    });
});
