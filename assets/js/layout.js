/**
 * Shared Layout Components (Navbar & Footer)
 * عدّل هنا ليظهر التغيير فوراً في جميع صفحات الموقع
 */
(function () {
  const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isHome = currentPage === 'index.html' || currentPage === '';
  const isServicesGroup = ['services.html', 'furniture.html', 'kitchens.html'].includes(currentPage);
  const isAboutGroup = currentPage === 'about.html';

  const navbarTarget = document.getElementById('site-navbar');
  if (navbarTarget) {
    navbarTarget.innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary sticky-top shadow py-3 site-navbar">
        <div class="container">
            <a class="navbar-brand" href="index.html">
                <span class="fw-bold fs-3 mb-0 d-inline-flex align-items-center gap-2">الجزيرة للأثاث <i class="bi bi-house-door"></i></span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent"
                aria-controls="navbarContent" aria-expanded="false" aria-label="تبديل التنقل">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-2 gap-1 fs-5 text-center align-items-lg-center">
                    <li class="nav-item">
                        <a class="nav-link ${isHome ? 'active' : ''} py-2 px-3" ${isHome ? 'aria-current="page"' : ''} href="index.html">
                            <i class="fas fa-home"></i><span>الرئيسية</span>
                        </a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle ${isServicesGroup ? 'active' : ''} py-2 px-3" href="#"
                            id="servicesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <i class="fas fa-concierge-bell"></i><span>خدماتنا</span>
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="servicesDropdown">
                            <li><a class="dropdown-item ${currentPage === 'services.html' ? 'active' : ''}" href="services.html">الخامات</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><a class="dropdown-item ${currentPage === 'furniture.html' ? 'active' : ''}" href="furniture.html">الأثاث</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><a class="dropdown-item ${currentPage === 'kitchens.html' ? 'active' : ''}" href="kitchens.html">المطابخ</a></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link ${currentPage === 'products.html' ? 'active' : ''} py-2 px-3" href="products.html">
                            <i class="fas fa-couch"></i><span>منتجاتنا</span>
                        </a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle ${isAboutGroup ? 'active' : ''} py-2 px-3"
                            href="about.html" id="aboutDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <i class="fas fa-info-circle"></i><span>عن الشركة</span>
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="aboutDropdown">
                            <li><a class="dropdown-item ${currentPage === 'about.html' ? 'active' : ''}" href="about.html">تاريخنا</a></li>
                            <li><hr class="dropdown-divider"></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link ${currentPage === 'contact.html' ? 'active' : ''} py-2 px-3" href="contact.html">
                            <i class="fas fa-phone"></i><span>اتصل بنا</span>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>`;
  }

  const footerTarget = document.getElementById('site-footer');
  if (footerTarget) {
    footerTarget.innerHTML = `<footer class="bg-dark text-white pt-5 pb-3">
        <div class="container">
            <div class="row g-4">
                <div class="col-lg-4">
                    <div class="d-flex align-items-center mb-3">
                        <div class="bg-primary rounded p-2 me-3"><i class="fas fa-couch text-white"></i></div>
                        <h5 class="mb-0 text-white">الجزيرة للأثاث المستعمل</h5>
                    </div>
                    <p class="text-light mb-4">نحو عالم أكثر جمالاً وروعة في تصميمات الأثاث.</p>
                    <div class="social-links d-flex justify-content-lg-start justify-content-center me-0"><a href="#"
                            class="social-circle facebook me-3 d-flex align-items-center justify-content-center"
                            title="فيسبوك"><i class="fab fa-facebook-f"></i></a><a href="#"
                            class="social-circle twitter me-3 d-flex align-items-center justify-content-center"
                            title="تويتر"><i class="fab fa-twitter"></i></a><a href="#"
                            class="social-circle instagram me-3 d-flex align-items-center justify-content-center"
                            title="إنستجرام"><i class="fab fa-instagram"></i></a><a href="https://wa.me/+966559394214"
                            class="social-circle whatsapp me-3 d-flex align-items-center justify-content-center"
                            title="واتساب"><i class="fab fa-whatsapp"></i></a></div>
                </div>
                <div class="col-lg-3">
                    <h6 class="text-primary mb-3">خدماتنا</h6>
                    <ul class="list-unstyled">
                        <li class="mb-2"><a href="#" class="text-light footer-link text-decoration-none">تصميم مخصص</a>
                        </li>
                        <li class="mb-2"><a href="#" class="text-light footer-link text-decoration-none">استشارات
                                ديكور</a></li>
                        <li class="mb-2"><a href="#" class="text-light footer-link text-decoration-none">تصنيع أثاث</a>
                        </li>
                        <li><a href="#" class="text-light footer-link text-decoration-none">تركيب وصيانة</a></li>
                    </ul>
                </div>
                <div class="col-lg-3">
                    <h6 class="text-primary mb-3">اتصل بنا</h6>
                    <ul class="list-unstyled">
                        <li class="mb-2 d-flex align-items-center"><i
                                class="fas fa-map-marker-alt text-primary me-2"></i><span>الرياض</span></li>
                        <li class="mb-2 d-flex align-items-center"><i
                                class="fas fa-phone text-primary me-2"></i><span>966559394214+</span></li>
                        <li class="mb-2 d-flex align-items-center"><i
                                class="fas fa-envelope text-primary me-2"></i><span>info@aljazira.com</span></li>
                        <li class="d-flex align-items-center"><i class="fas fa-clock text-primary me-2"></i><span>من 10
                                ص الي 10 م</span></li>
                    </ul>
                </div>
            </div>
            <hr class="my-4 bg-primary">
            <div class="row align-items-center">
                <div class="col-md-6">
                    <p class="mb-0 text-light">&copy; 2026 الجزيرة للأثاث المستعمل بالرياض. جميع الحقوق محفوظة.</p>
                </div>
                <div class="col-md-6 text-md-end"><a href="#"
                        class="text-light footer-link text-decoration-none me-3">سياسة الخصوصية</a><a href="#"
                        class="text-light footer-link text-decoration-none me-3">شروط الاستخدام</a></div>
            </div>
        </div>
    </footer>`;
  }
})();
