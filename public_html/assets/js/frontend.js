

// header event
(function () {
    const $header = document.querySelector('#header');

    if($header) {
        const $hdTop = $header.querySelector('.hd-top');
        
        const $hdMenu = $header.querySelector('.hd-menu');
        const $outerMenu = $header.querySelector('.outer-menu');
        const $outerItems = Array.from($outerMenu.children);
        const $innerMenus = $header.querySelectorAll('.inner-menu');
        const $menu_btn = $header.querySelector('.menu-btn');

        
        /* 헤더 스크롤할 y값 */
        let topBarH = $hdTop.offsetHeight;
        $header.style.setProperty('--hd-top-H',`${topBarH}`);
        
        
        const headerScroll_handler = ()=> {
            let lastScrollY = window.scrollY;

            window.addEventListener('scroll', ()=> {
                const currentScrollY = window.scrollY;

                if(currentScrollY > lastScrollY && currentScrollY > 0) {
                $header.classList.add('scroll');
                } else {
                    $header.classList.remove('scroll');
                }

                lastScrollY = currentScrollY;
            })

            $menu_btn.addEventListener('click', ()=> {
                $hdMenu.classList.toggle('open');
            });
        }

        /* 모바일에서 outer menu 클릭시 innermenu show */
        const Menu_handler = () => {
            $outerItems.forEach(($li, index) => {
                if (index === 0) {
                    $li.classList.add('show');
                } else {
                    $li.classList.remove('show');
                }

                $li.addEventListener('click', (e) => {
                    const target = e.currentTarget;
                    const isOpen = target.classList.contains('show');

                    // 1. 모든 아이템의 show 클래스를 일단 다 지움
                    $outerItems.forEach((item) => item.classList.remove('show'));

                    // 2. 이미 열려있던 걸 누른 게 아니라면, 해당 아이템만 열어줌
                    if (!isOpen) {
                        target.classList.add('show');
                    }
                });
            });
        }

        headerScroll_handler();
        Menu_handler();
    
    }

})();




// select 같은 작은 ui 컴포넌트에 적용하는 건 여기 작성
(function () {
    class CustomSelect {
        static init() {
            document.querySelectorAll(".ui-select").forEach((el) => {
                if (!el.dataset.init) {
                    new CustomSelect(el);
                    el.dataset.init = "true";
                }
            });
        }

        constructor(root) {
            this.root = root;
            this.select = root.querySelector("select");
            this.button = root.querySelector(".ui-select-btn");
            this.list = root.querySelector(".ui-select-list");

            this.render();

            if (window.matchMedia("(pointer: coarse)").matches) {
                // 모바일에선 브라우저 셀렉트 열기 형식으로 전환
                this.bindMobile();
            } else {
                this.bindDesktop();
            }
        }

        render() {
            this.list.innerHTML = "";

            [...this.select.options].forEach((option) => {
                const li = document.createElement("li");

                li.textContent = option.textContent;
                li.dataset.value = option.value;

                if (option.disabled) {
                    li.classList.add("disabled");
                }

                if (option.selected) {
                    li.classList.add("active");
                    this.button.textContent = option.textContent;
                }

                this.list.appendChild(li);
            });

            if (!this.button.textContent) {
                this.button.textContent =
                    this.root.dataset.placeholder ||
                    this.select.options[0]?.textContent ||
                    "선택";
            }
        }

        bindDesktop() {
            this.button.addEventListener("click", (e) => {
                e.stopPropagation();

                document.querySelectorAll(".ui-select.open").forEach((item) => {
                    if (item !== this.root) {
                        item.classList.remove("open");
                    }
                });

                this.root.classList.toggle("open");
            });

            this.list.addEventListener("click", (e) => {
                const li = e.target.closest("li");

                if (!li || li.classList.contains("disabled")) return;

                this.button.textContent = li.textContent;

                this.select.value = li.dataset.value;

                this.list.querySelectorAll("li").forEach((item) => {
                    item.classList.remove("active");
                });

                li.classList.add("active");

                this.root.classList.remove("open");

                this.select.dispatchEvent(new Event("change"));
            });
        }

        bindMobile() {
            this.select.style.display = "block";
            this.select.style.opacity = "0";
            this.select.style.position = "absolute";
            this.select.style.inset = "0";

            this.button.style.pointerEvents = "none";

            this.select.addEventListener("change", () => {

                this.button.textContent =
                    this.select.selectedOptions[0].textContent;

            });
        }
    }

    CustomSelect.init();

    // 셀렉트 외부 클릭시 닫힘
    document.addEventListener("click", () => {
        document.querySelectorAll(".ui-select.open").forEach((item) => {
            item.classList.remove("open");
        });
    });

})();


// 모달
// (function(){
//     const dialog = document.getElementById('myDialog');
//     const openBtn = document.getElementById('openBtn');
//     const closeBtn = document.getElementById('closeBtn');

//     // 1. 모달 열기 (뒷배경을 어둡게 막아주는 표준 방식)
//     openBtn.addEventListener('click', () => {
//         dialog.showModal(); 
//     });

//     // 2. 모달 닫기
//     closeBtn.addEventListener('click', () => {
//         dialog.close();
//     });

//     dialog.addEventListener('click', (e) => {
//     // 클릭된 타겟이 dialog 본체가 아니라 backdrop 영역일 때 닫기
//     if (e.target === dialog) {
//         dialog.close();
//     }
//     });
// })();