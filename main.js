/**
 * Aura Audio - Lógica Principal (main.js)
 * Maneja el estado del carrito, animaciones de scroll y UI interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONFIGURACIÓN DEL SCROLL REVEAL (INTERSECTION OBSERVER) ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 2. SISTEMA DE CARRITO DE COMPRAS ---
    let cart = [];
    
    const cartCountBadge = document.getElementById('cart-count');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCartBtn = document.getElementById('close-cart');
    const openCartBtn = document.getElementById('open-cart');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');
    let cartTotalValue = 0;
    
    const toggleCart = () => {
        const isClosed = cartDrawer.classList.contains('translate-x-full');
        if (isClosed) {
            cartDrawer.classList.remove('translate-x-full');
            cartOverlay.classList.remove('opacity-0', 'pointer-events-none');
            cartOverlay.classList.add('opacity-100');
            document.body.style.overflow = 'hidden';
        } else {
            cartDrawer.classList.add('translate-x-full');
            cartOverlay.classList.add('opacity-0', 'pointer-events-none');
            cartOverlay.classList.remove('opacity-100');
            document.body.style.overflow = '';
        }
    };

    openCartBtn?.addEventListener('click', toggleCart);
    closeCartBtn?.addEventListener('click', toggleCart);
    cartOverlay?.addEventListener('click', toggleCart);

    const renderCart = () => {
        cartItemsContainer.innerHTML = '';
        cartTotalValue = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="flex flex-col items-center justify-center h-full text-gray-400">
                    <i class="ph ph-shopping-cart text-5xl mb-4"></i>
                    <p>Tu carrito está vacío.</p>
                </div>
            `;
        } else {
            cart.forEach((item, index) => {
                cartTotalValue += item.price;
                const itemHTML = `
                    <div class="flex items-center gap-4 border-b border-gray-100 py-4">
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg bg-gray-50 mix-blend-multiply border border-gray-100">
                        <div class="flex-grow">
                            <h4 class="font-bold text-gray-900 leading-tight">${item.name}</h4>
                            <p class="text-brand-900 font-semibold">$${item.price}</p>
                        </div>
                        <button class="text-gray-400 hover:text-red-500 transition-colors remove-item-btn" data-index="${index}">
                            <i class="ph ph-trash text-xl"></i>
                        </button>
                    </div>
                `;
                cartItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
            });
        }

        cartTotalElement.innerText = `$${cartTotalValue}`;
        if (cartCountBadge) {
            cartCountBadge.innerText = cart.length;
            cartCountBadge.classList.add('scale-150');
            setTimeout(() => cartCountBadge.classList.remove('scale-150'), 200);
        }

        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.getAttribute('data-index');
                removeFromCart(index);
            });
        });
    };

    window.addToCart = (name, price, imageSrc) => {
        cart.push({ name, price, image: imageSrc });
        renderCart();
        showToast(`Agregaste ${name} al carrito.`);
    };

    const removeFromCart = (index) => {
        cart.splice(index, 1);
        renderCart();
    };


    // --- 3. SISTEMA DE TOASTS ---
    const toastContainer = document.getElementById('toast-container');
    
    const showToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'bg-brand-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 toast-enter mb-3 border border-gray-800';
        toast.innerHTML = `
            <div class="bg-green-500 rounded-full p-1"><i class="ph-bold ph-check text-white"></i></div>
            <p class="font-medium text-sm">${message}</p>
        `;
        
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.remove('toast-enter');
            toast.classList.add('toast-leave');
            setTimeout(() => toast.remove(), 400); 
        }, 3000);
    };

    // --- 4. SIMULACIÓN DE PAGO AUTOMÁTICO (EL EFECTO WOW) ---
    const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutBtn = document.getElementById('close-checkout');
    
    // Campos del formulario
    const nameInput = document.getElementById('chk-name');
    const cardInput = document.getElementById('chk-card');
    const expInput = document.getElementById('chk-exp');
    const cvvInput = document.getElementById('chk-cvv');
    const checkoutTotalDisplay = document.getElementById('checkout-total-display');
    const confirmPayBtn = document.getElementById('btn-confirm-pay');
    
    // Elementos de éxito
    const successScreen = document.getElementById('checkout-success');
    const successIconBg = document.getElementById('success-icon-bg');
    const successTitle = document.getElementById('success-title');
    const successDesc = document.getElementById('success-desc');
    const closeSuccessBtn = document.getElementById('close-checkout-success');
    
    // Ghost cursor
    const ghostCursor = document.getElementById('ghost-cursor');
    
    let simTimeout;

    // Función para escribir texto letra por letra
    const typeText = async (element, text, speed = 50) => {
        element.value = "";
        for (let i = 0; i < text.length; i++) {
            element.value += text.charAt(i);
            await new Promise(resolve => setTimeout(resolve, speed));
        }
    };

    const resetCheckout = () => {
        nameInput.value = '';
        cardInput.value = '';
        expInput.value = '';
        cvvInput.value = '';
        ghostCursor.style.opacity = '0';
        successScreen.classList.add('opacity-0', 'pointer-events-none');
        successIconBg.classList.remove('scale-100');
        successIconBg.classList.add('scale-0');
        successTitle.classList.remove('opacity-100', 'translate-y-0');
        successDesc.classList.remove('opacity-100', 'translate-y-0');
        closeSuccessBtn.classList.remove('opacity-100');
        confirmPayBtn.classList.remove('bg-green-500');
        confirmPayBtn.innerHTML = `
            <span id="btn-pay-text">Confirmar Pago Automático</span>
            <div class="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
        `;
    };

    const closeCheckoutModal = () => {
        checkoutModal.classList.add('opacity-0', 'pointer-events-none');
        document.body.style.overflow = '';
        clearTimeout(simTimeout);
    };

    closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
    
    closeSuccessBtn.addEventListener('click', () => {
        closeCheckoutModal();
        // Vaciar carrito después de compra exitosa
        cart = [];
        renderCart();
    });

    proceedCheckoutBtn.addEventListener('click', async () => {
        if (cart.length === 0) {
            showToast("Tu carrito está vacío.");
            return;
        }

        // 1. Ocultar el carrito
        toggleCart();
        
        // 2. Preparar el modal
        resetCheckout();
        checkoutTotalDisplay.innerText = `$${cartTotalValue}`;
        checkoutModal.classList.remove('opacity-0', 'pointer-events-none');
        document.body.style.overflow = 'hidden';

        // 3. Iniciar secuencia automática después de 1 segundo
        simTimeout = setTimeout(async () => {
            // Llenar Nombre
            await typeText(nameInput, "Robert Santana", 100);
            await new Promise(r => setTimeout(r, 400));
            
            // Llenar Tarjeta (con formato)
            const cardNum = "4242  4242  4242  4242";
            for(let i = 0; i < cardNum.length; i++) {
                cardInput.value += cardNum.charAt(i);
                await new Promise(r => setTimeout(r, 50));
            }
            await new Promise(r => setTimeout(r, 400));
            
            // Llenar Exp y CVV en paralelo
            typeText(expInput, "12/28", 100);
            await typeText(cvvInput, "123", 150);
            
            await new Promise(r => setTimeout(r, 800));

            // 4. Mover el cursor fantasma
            const btnRect = confirmPayBtn.getBoundingClientRect();
            
            // Posicionar el cursor en la esquina inferior izquierda
            ghostCursor.style.left = '10%';
            ghostCursor.style.top = '80%';
            ghostCursor.style.opacity = '1';
            
            await new Promise(r => setTimeout(r, 200));
            
            // Animar el movimiento hacia el botón
            ghostCursor.style.transition = 'all 1.5s cubic-bezier(0.25, 1, 0.5, 1)';
            ghostCursor.style.left = `${btnRect.left + (btnRect.width / 2)}px`;
            ghostCursor.style.top = `${btnRect.top + (btnRect.height / 2)}px`;
            
            await new Promise(r => setTimeout(r, 1600)); // Esperar que termine el movimiento
            
            // Simular clic (Scale down)
            ghostCursor.style.transition = 'all 0.1s ease';
            ghostCursor.style.transform = 'scale(0.8)';
            confirmPayBtn.style.transform = 'scale(0.98)';
            
            await new Promise(r => setTimeout(r, 150));
            
            // Soltar clic
            ghostCursor.style.transform = 'scale(1)';
            confirmPayBtn.style.transform = 'scale(1)';
            ghostCursor.style.opacity = '0'; // Ocultar cursor
            
            // 5. Estado de carga en el botón
            confirmPayBtn.innerHTML = `<i class="ph-bold ph-spinner animate-spin text-2xl"></i> Procesando...`;
            
            await new Promise(r => setTimeout(r, 1500));
            
            // 6. Mostrar Pantalla de Éxito
            confirmPayBtn.classList.add('bg-green-500');
            confirmPayBtn.innerHTML = `<i class="ph-bold ph-check text-2xl"></i> ¡Aprobado!`;
            
            await new Promise(r => setTimeout(r, 600));
            
            successScreen.classList.remove('opacity-0', 'pointer-events-none');
            
            // Animar elementos de éxito en cascada
            setTimeout(() => {
                successIconBg.classList.remove('scale-0');
                successIconBg.classList.add('scale-100');
            }, 100);
            
            setTimeout(() => {
                successTitle.classList.remove('opacity-0', 'translate-y-4');
                successTitle.classList.add('opacity-100', 'translate-y-0');
            }, 300);
            
            setTimeout(() => {
                successDesc.classList.remove('opacity-0', 'translate-y-4');
                successDesc.classList.add('opacity-100', 'translate-y-0');
            }, 500);
            
            setTimeout(() => {
                closeSuccessBtn.classList.add('opacity-100');
            }, 800);

        }, 1000);
    });

    // --- 5. FILTROS BÁSICOS ---
    const filterSelect = document.getElementById('sort-filter');
    const productGrid = document.getElementById('product-grid');
    
    if (filterSelect && productGrid) {
        filterSelect.addEventListener('change', () => {
            productGrid.style.opacity = '0';
            setTimeout(() => {
                let cards = Array.from(productGrid.children);
                cards.sort(() => Math.random() - 0.5); 
                
                productGrid.innerHTML = '';
                cards.forEach((card, index) => {
                    card.classList.remove('active');
                    setTimeout(() => card.classList.add('active'), index * 100);
                    productGrid.appendChild(card);
                });
                
                productGrid.style.opacity = '1';
            }, 300);
        });
    }

});
