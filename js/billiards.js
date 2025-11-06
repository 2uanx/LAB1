$(document).ready(function () {

  $("#preloder").fadeOut(300);

  $(".set-bg").each(function () {
    var bg = $(this).attr("data-setbg");
    if (bg) $(this).css("background-image", "url(" + bg + ")");
  });

  $(".latest-product__slider").owlCarousel({
    loop: true,
    margin: 10,
    nav: false,
    items: 1,
    dots: true,
    autoplay: true,
    autoplayTimeout: 4000
  });

  try {
    var mixer = mixitup('#productGrid', {
      selectors: { target: '.mix' },
      animation: { duration: 250 }
    });
  } catch (e) {

    console.warn('mixitup init failed', e);
  }

  $("#filterControls li").on("click", function () {
    $("#filterControls li").removeClass("active");
    $(this).addClass("active");
    var filter = $(this).data("filter");
    try { mixer.filter(filter); } catch (e) {}
  });

  const products = {
    B1: { id: "B1", title: "Bàn Rasson HERO 8ft", price: 45000000, img: "https://images.unsplash.com/photo-1600713905843-2d44d4d4a1d3?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder", desc: "Bàn giải đấu, khung gỗ nguyên khối, vải chất lượng cao." },
    B2: { id: "B2", title: "Bàn Club 7ft", price: 18000000, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder", desc: "Bàn phù hợp CLB, cân bằng tốt, giá hợp lý." },
    C1: { id: "C1", title: "Gậy Cuetec Pro X", price: 4500000, img: "https://images.unsplash.com/photo-1582719478250-2f5a3b12f6b9?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder", desc: "Gậy carbon, cân bằng, độ nẩy tốt." },
    C2: { id: "C2", title: "Gậy MIT Classic", price: 2200000, img: "https://images.unsplash.com/photo-1582719478709-3cfc837d5c2e?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder", desc: "Gậy dành cho CLB và người mới." },
    A1: { id: "A1", title: "Bao gậy leather", price: 350000, img: "https://images.unsplash.com/photo-1602524815016-0cf8a5f3f2c6?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder", desc: "Bao gậy nhiều ngăn, da PU bền." },
    BL1: { id: "BL1", title: "Bóng Aramith Premium", price: 1200000, img: "https://images.unsplash.com/photo-1521044826316-2f3b7c5f2d90?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder", desc: "Bóng tiêu chuẩn thi đấu, độ chính xác cao." }
  };

  var cart = {};

  function formatMoney(v) { return v.toLocaleString('vi-VN') + '₫'; }
  function updateCartUI() {
    var count = Object.values(cart).reduce((s, x) => s + x.qty, 0);
    var total = Object.values(cart).reduce((s, x) => s + x.qty * x.price, 0);
    $("#cartCount").text(count);
    $("#favCount").text(0);
    $("#cartPrice").text(formatMoney(total));
    $("#mobileCartCount").text(count);
    $("#mobileCartPrice").text(formatMoney(total));
  }

  $(document).on("click", ".addcart-btn", function (e) {
    e.preventDefault();
    var id = $(this).data("id");
    var p = products[id];
    if (!p) return alert("Sản phẩm không tồn tại (demo).");
    if (!cart[id]) cart[id] = { ...p, qty: 0 };
    cart[id].qty++;
    updateCartUI();
    $(this).addClass('added');
    setTimeout(() => $(this).removeClass('added'), 600);
  });

  $(document).on("click", ".fav-btn", function (e) {
    e.preventDefault();

    var current = parseInt($("#favCount").text(), 10) || 0;
    $("#favCount").text(current + 1);
  });


  function openQuick(id) {
    var p = products[id];
    if (!p) return;
    $("#qmImg").attr("src", p.img);
    $("#qmTitle").text(p.title);
    $("#qmPrice").text(formatMoney(p.price));
    $("#qmDesc").text(p.desc);
    $("#quickModal").fadeIn(160);
    $("#qmAddCart").data("id", id);
  }
  $(document).on("click", ".quickview-btn", function (e) {
    e.preventDefault();
    var id = $(this).data("id");
    openQuick(id);
  });
  $(".quick-modal-close, #qmClose").on("click", function () { $("#quickModal").fadeOut(120); });
  $("#qmAddCart").on("click", function () {
    var id = $(this).data("id");
    if (!cart[id]) cart[id] = { ...products[id], qty: 0 };
    cart[id].qty++;
    updateCartUI();
    $("#quickModal").fadeOut(120);
    alert("Đã thêm vào giỏ (demo)");
  });

  
  $("#searchBtn").on("click", function () {
    var q = $("#searchInput").val().trim().toLowerCase();
    if (!q) { mixer.filter('*'); $("#filterControls li").removeClass('active').first().addClass('active'); return; }

    var matched = [];
    $(".featured__item__text h6").each(function () {
      var txt = $(this).text().toLowerCase();
      var parent = $(this).closest('.mix');
      if (txt.indexOf(q) !== -1) {
        matched.push(parent.get(0));
      }
    });

    $(".mix").hide();
    $(matched).show();
    $("#filterControls li").removeClass('active');
  });

  $("#subscribeBtn").on("click", function () {
    var e = $("#subscribeEmail").val().trim();
    if (!e) { alert("Nhập email."); return; }
    alert("Cảm ơn! (Demo) Đã đăng ký: " + e);
    $("#subscribeEmail").val("");
  });


  $("#cartBtn, #mobileCartCount").on("click", function (e) {
    e.preventDefault();
    var summary = Object.values(cart).map(i => `${i.title} x${i.qty} — ${formatMoney(i.qty * i.price)}`).join("\n");
    if (!summary) alert("Giỏ hàng trống.");
    else alert("Giỏ hàng (demo):\n\n" + summary + "\n\nTổng: " + $("#cartPrice").text());
  });

});
