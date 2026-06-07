document.addEventListener("DOMContentLoaded", function() {

  // ===== العناصر الرئيسية =====
  const splash = document.getElementById("splash");
  const login = document.getElementById("login");
  const app = document.getElementById("app");
  
  const startBtn = document.getElementById("startBtn");
  const loginBtn = document.getElementById("loginBtn");
  
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const closeSidebar = document.getElementById("closeSidebar");
  
  // ===== أزرار القائمة الجانبية =====
  const homeBtn = document.getElementById("homeBtn");
  const reportBtn = document.getElementById("reportBtn");
  const truckRequestBtn = document.getElementById("truckRequestBtn");
  const myRequestsBtn = document.getElementById("myRequestsBtn");
  const availableTrucksBtn = document.getElementById("availableTrucksBtn");
  const statsBtn = document.getElementById("statsBtn");
  const rewardsBtn = document.getElementById("rewardsBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  
  // ===== الصفحات =====
  const homePage = document.getElementById("homePage");
  const reportPage = document.getElementById("reportPage");
  const truckRequestPage = document.getElementById("truckRequestPage");
  const myRequestsPage = document.getElementById("myRequestsPage");
  const availableTrucksPage = document.getElementById("availableTrucksPage");
  const statsPage = document.getElementById("statsPage");
  const rewardsPage = document.getElementById("rewardsPage");
  
  // ===== حقول تسجيل الدخول =====
  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const phone = document.getElementById("phone");
  const role = document.getElementById("role");
  const truckFields = document.getElementById("truckFields");
  const truckType = document.getElementById("truckType");
  const truckPlate = document.getElementById("truckPlate");
  
  // ===== عناصر الملف الشخصي =====
  const profileName = document.getElementById("profileName");
  const profilePhone = document.getElementById("profilePhone");
  const profileRole = document.getElementById("profileRole");
  const profileReports = document.getElementById("profileReports");
  
  // ===== عناصر الإبلاغ =====
  const imageInput = document.getElementById("imageInput");
  const imagePreview = document.getElementById("imagePreview");
  const address = document.getElementById("address");
  const quantity = document.getElementById("quantity");
  const wasteType = document.getElementById("wasteType");
  const submitReportBtn = document.getElementById("submitReportBtn");
  
  // ===== منطقة رفع الصورة =====
  const uploadArea = document.getElementById("uploadArea");
  if (uploadArea && imageInput) {
    uploadArea.addEventListener("click", function(e) {
      e.preventDefault();
      imageInput.click();
    });
  }
  
  // ===== عناصر طلب الشاحنة =====
  const requestAddress = document.getElementById("requestAddress");
  const requestWasteType = document.getElementById("requestWasteType");
  const requestQuantity = document.getElementById("requestQuantity");
  const requestTruckType = document.getElementById("requestTruckType");
  const requestDate = document.getElementById("requestDate");
  const requestTime = document.getElementById("requestTime");
  const requestNotes = document.getElementById("requestNotes");
  const submitRequestBtn = document.getElementById("submitRequestBtn");
  
  // ===== عناصر طلباتي =====
  const pendingRequests = document.getElementById("pendingRequests");
  const acceptedRequests = document.getElementById("acceptedRequests");
  const completedRequests = document.getElementById("completedRequests");
  
  // ===== عناصر الشاحنات المتاحة =====
  const filterTruckType = document.getElementById("filterTruckType");
  const availableTrucksList = document.getElementById("availableTrucksList");
  
  // ===== عناصر المكافآت =====
  const count = document.getElementById("count");
  const money = document.getElementById("money");
  const remaining = document.getElementById("remaining");
  const progressFill = document.getElementById("progressFill");
  
  // ===== عناصر الإحصائيات =====
  const totalReports = document.getElementById("totalReports");
  const totalBalance = document.getElementById("totalBalance");
  const totalTruckRequests = document.getElementById("totalTruckRequests");
  const completedRequestsCount = document.getElementById("completedRequestsCount");
  const avgQuantity = document.getElementById("avgQuantity");
  const recentReports = document.getElementById("recentReports");
  
  // ===== عناصر توزيع النفايات =====
  const concreteCount = document.getElementById("concreteCount");
  const brickCount = document.getElementById("brickCount");
  const woodCount = document.getElementById("woodCount");
  const stoneCount = document.getElementById("stoneCount");
  const concretePercent = document.getElementById("concretePercent");
  const brickPercent = document.getElementById("brickPercent");
  const woodPercent = document.getElementById("woodPercent");
  const stonePercent = document.getElementById("stonePercent");
  
  // ===== عنصر Toast =====
  const toast = document.getElementById("toast");
  
  // ===== تصفير جميع البيانات =====
  localStorage.clear();
  
  // ===== البيانات المخزنة (مبدئياً فارغة) =====
  let reports = [];
  let balance = 0;
  let userData = null;
  let truckRequests = [];
  let trucks = [];
  
  // ===== إضافة أمثلة فقط للشاحنات المتاحة والطلبات المعلقة =====
  function loadDemoData() {
    // أمثلة للشاحنات المتاحة فقط
    trucks = [
      { id: 1001, ownerName: "علي بن محمد", phone: "0555123456", type: "كبيرة", plate: "1234 ت و", available: true, rating: 4.5 },
      { id: 1002, ownerName: "سعيد أحمد", phone: "0555765432", type: "متوسطة", plate: "5678 س ج", available: true, rating: 4.2 },
      { id: 1005, ownerName: "خالد عمر", phone: "0555445566", type: "متوسطة", plate: "7890 م ص", available: true, rating: 4.6 }
    ];
    localStorage.setItem("trucks", JSON.stringify(trucks));
    
   
  }
  
  // ===== دالة لتحويل حجم النفاية إلى قيمة رقمية للمتوسط =====
  function getQuantityValue(quantityText) {
    switch(quantityText) {
      case "صغير":
        return 1;
      case "متوسط":
        return 3;
      case "كبير":
        return 7;
      default:
        return 1;
    }
  }
  
  console.log("CityClean DZ - تم تحميل التطبيق بنجاح");
  
  // ===== معاينة الصورة قبل الرفع =====
  if (imageInput) {
    imageInput.addEventListener("change", function(e) {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          showToast("الصورة كبيرة جدا (الحد الأقصى 5 ميجابايت)");
          imageInput.value = "";
          return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
          imagePreview.innerHTML = '<img src="' + e.target.result + '" alt="معاينة الصورة" style="width:100%; border-radius:20px;">';
          imagePreview.classList.add("show");
        };
        reader.readAsDataURL(file);
      }
    });
  }
  
  // ===== إظهار/إخفاء حقول الشاحنة عند تغيير الدور =====
  if (role) {
    role.addEventListener("change", function() {
      if (role.value === "صاحب شاحنة") {
        truckFields.style.display = "block";
      } else {
        truckFields.style.display = "none";
      }
    });
  }
  
  // ===== تعيين الحد الأدنى للتاريخ =====
  if (requestDate) {
    const today = new Date().toISOString().split('T')[0];
    requestDate.min = today;
    requestDate.value = today;
  }
  
  // ===== شاشة البداية =====
  if (startBtn) {
    startBtn.addEventListener("click", function() {
      splash.classList.add("hidden");
      login.classList.remove("hidden");
    });
  }
  
  // ===== تسجيل الدخول =====
  if (loginBtn) {
    loginBtn.addEventListener("click", function() {
      if (!firstName.value.trim()) {
        showToast("الرجاء إدخال الاسم");
        firstName.focus();
        return;
      }
      
      if (!lastName.value.trim()) {
        showToast("الرجاء إدخال اللقب");
        lastName.focus();
        return;
      }
      
      if (!phone.value.trim()) {
        showToast("الرجاء إدخال رقم الهاتف");
        phone.focus();
        return;
      }
      
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone.value.trim())) {
        showToast("رقم الهاتف يجب أن يكون 10 أرقام");
        phone.focus();
        return;
      }
      
      if (role.value === "صاحب شاحنة") {
        if (!truckType.value.trim() || !truckPlate.value.trim()) {
          showToast("الرجاء إدخال نوع الشاحنة ورقم اللوحة");
          return;
        }
      }
      
      userData = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        phone: phone.value.trim(),
        role: role.value,
        truckType: role.value === "صاحب شاحنة" ? truckType.value : null,
        truckPlate: role.value === "صاحب شاحنة" ? truckPlate.value : null
      };
      localStorage.setItem("user", JSON.stringify(userData));
      
      if (role.value === "صاحب شاحنة") {
        const newTruck = {
          id: Date.now(),
          ownerName: firstName.value + " " + lastName.value,
          phone: phone.value,
          type: truckType.value,
          plate: truckPlate.value,
          available: true,
          rating: 0
        };
        trucks.push(newTruck);
        localStorage.setItem("trucks", JSON.stringify(trucks));
      }
      
      // تحميل الأمثلة بعد تسجيل الدخول
      loadDemoData();
      
      login.classList.add("hidden");
      app.classList.remove("hidden");
      
      updateUserProfile();
      showPage("home");
      updateRewards();
      updateStats();
      
      showToast("مرحبا " + firstName.value);
      
      setTimeout(focusMapOnAinSmara, 500);
    });
  }
  
  // ===== تحديث الملف الشخصي =====
  function updateUserProfile() {
    if (userData && profileName) {
      profileName.textContent = userData.firstName + " " + userData.lastName;
      profilePhone.textContent = userData.phone;
      if (profileRole) {
        profileRole.textContent = "الدور: " + userData.role;
        if (userData.role === "صاحب شاحنة") {
          profileRole.textContent = profileRole.textContent + " - " + userData.truckType + " (" + userData.truckPlate + ")";
        }
      }
      profileReports.textContent = "عدد البلاغات: " + reports.length;
    }
  }
  
  // ===== التحكم في الشريط الجانبي =====
  if (menuToggle) {
    menuToggle.addEventListener("click", function() {
      sidebar.classList.add("open");
    });
  }
  
  if (closeSidebar) {
    closeSidebar.addEventListener("click", function() {
      sidebar.classList.remove("open");
    });
  }
  
  document.addEventListener("click", function(e) {
    if (sidebar && sidebar.classList.contains("open") && 
        !sidebar.contains(e.target) && 
        menuToggle && !menuToggle.contains(e.target)) {
      sidebar.classList.remove("open");
    }
  });
  
  // ===== التنقل بين الصفحات =====
  function showPage(page) {
    homePage.classList.remove("active");
    reportPage.classList.remove("active");
    if (truckRequestPage) truckRequestPage.classList.remove("active");
    if (myRequestsPage) myRequestsPage.classList.remove("active");
    if (availableTrucksPage) availableTrucksPage.classList.remove("active");
    statsPage.classList.remove("active");
    rewardsPage.classList.remove("active");
    
    if (page === "home") homePage.classList.add("active");
    if (page === "report") reportPage.classList.add("active");
    if (page === "truckRequest" && truckRequestPage) {
      truckRequestPage.classList.add("active");
      if (address && address.value) requestAddress.value = address.value;
    }
    if (page === "myRequests" && myRequestsPage) {
      myRequestsPage.classList.add("active");
      loadRequests();
    }
    if (page === "availableTrucks" && availableTrucksPage) {
      availableTrucksPage.classList.add("active");
      loadAvailableTrucks();
    }
    if (page === "stats") {
      statsPage.classList.add("active");
      updateStats();
    }
    if (page === "rewards") {
      rewardsPage.classList.add("active");
      updateRewards();
    }
    
    document.querySelectorAll(".sidebar-item").forEach(function(btn) {
      btn.classList.remove("active");
    });
    
    if (page === "home") homeBtn.classList.add("active");
    if (page === "report") reportBtn.classList.add("active");
    if (page === "truckRequest" && truckRequestBtn) truckRequestBtn.classList.add("active");
    if (page === "myRequests" && myRequestsBtn) myRequestsBtn.classList.add("active");
    if (page === "availableTrucks" && availableTrucksBtn) availableTrucksBtn.classList.add("active");
    if (page === "stats") statsBtn.classList.add("active");
    if (page === "rewards") rewardsBtn.classList.add("active");
    
    sidebar.classList.remove("open");
  }
  
  // ===== أحداث أزرار القائمة =====
  if (homeBtn) {
    homeBtn.addEventListener("click", function() {
      showPage("home");
      setTimeout(focusMapOnAinSmara, 100);
    });
  }
  
  if (reportBtn) {
    reportBtn.addEventListener("click", function() {
      showPage("report");
    });
  }
  
  if (truckRequestBtn) {
    truckRequestBtn.addEventListener("click", function() {
      showPage("truckRequest");
    });
  }
  
  if (myRequestsBtn) {
    myRequestsBtn.addEventListener("click", function() {
      showPage("myRequests");
    });
  }
  
  if (availableTrucksBtn) {
    availableTrucksBtn.addEventListener("click", function() {
      showPage("availableTrucks");
    });
  }
  
  if (statsBtn) {
    statsBtn.addEventListener("click", function() {
      showPage("stats");
    });
  }
  
  if (rewardsBtn) {
    rewardsBtn.addEventListener("click", function() {
      showPage("rewards");
    });
  }
  
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
      localStorage.clear();
      location.reload();
    });
  }
  
  // ===== إرسال البلاغ =====
  if (submitReportBtn) {
    submitReportBtn.addEventListener("click", function(event) {
      event.preventDefault();
      
      if (!userData) {
        showToast("الرجاء تسجيل الدخول أولا");
        return;
      }
      
      if (!address.value.trim()) {
        showToast("الرجاء إدخال العنوان");
        address.focus();
        return;
      }
      
      if (!quantity.value) {
        showToast("الرجاء اختيار الكمية");
        quantity.focus();
        return;
      }
      
      if (!imageInput.files[0]) {
        showToast("الرجاء اختيار صورة");
        return;
      }
      
      showToast("جاري رفع الصورة...");
      
      const reader = new FileReader();
      
      reader.onload = function(e) {
        const newReport = {
          id: Date.now(),
          address: address.value.trim(),
          quantity: quantity.value,
          wasteType: wasteType.value,
          image: e.target.result,
          date: new Date().toLocaleDateString("ar-DZ"),
          time: new Date().toLocaleTimeString("ar-DZ"),
          user: userData ? userData.firstName + " " + userData.lastName : "مستخدم"
        };
        
        reports.push(newReport);
        localStorage.setItem("reports", JSON.stringify(reports));
        
        if (reports.length > 0 && reports.length % 50 === 0) {
          balance += 1000;
          localStorage.setItem("balance", balance);
          showToast("مبروك! حصلت على 1000 دينار جزائري");
        } else {
          showToast("تم إرسال البلاغ بنجاح");
        }
        
        address.value = "";
        quantity.value = "صغير";
        wasteType.value = "خرسانة";
        imageInput.value = "";
        imagePreview.innerHTML = "";
        imagePreview.classList.remove("show");
        
        updateUserProfile();
        updateRewards();
        
        if (statsPage && statsPage.classList.contains("active")) {
          updateStats();
        }
      };
      
      reader.onerror = function() {
        showToast("حدث خطأ في قراءة الصورة");
      };
      
      reader.readAsDataURL(imageInput.files[0]);
    });
  }
  
  // ===== إرسال طلب شاحنة =====
  if (submitRequestBtn) {
    submitRequestBtn.addEventListener("click", function(event) {
      event.preventDefault();
      
      if (!userData) {
        showToast("الرجاء تسجيل الدخول أولا");
        return;
      }
      
      if (!requestAddress.value.trim()) {
        showToast("الرجاء إدخال العنوان");
        requestAddress.focus();
        return;
      }
      
      if (!requestDate.value) {
        showToast("الرجاء اختيار التاريخ");
        requestDate.focus();
        return;
      }
      
      const newRequest = {
        id: Date.now(),
        userId: userData.id || Date.now(),
        userName: userData.firstName + " " + userData.lastName,
        userPhone: userData.phone,
        address: requestAddress.value.trim(),
        wasteType: requestWasteType.value,
        quantity: requestQuantity.value,
        requestedTruckType: requestTruckType.value,
        date: requestDate.value,
        time: requestTime.value,
        notes: requestNotes.value,
        status: "pending",
        assignedTruck: null,
        createdAt: new Date().toISOString()
      };
      
      truckRequests.push(newRequest);
      localStorage.setItem("truckRequests", JSON.stringify(truckRequests));
      
      showToast("تم إرسال الطلب بنجاح");
      
      requestAddress.value = "";
      requestWasteType.value = "خرسانة";
      requestQuantity.value = "صغير";
      requestTruckType.value = "أي نوع";
      requestNotes.value = "";
      
      updateStats();
      showPage("myRequests");
    });
  }
  
  // ===== تحميل الطلبات =====
  function loadRequests() {
    if (!pendingRequests || !acceptedRequests || !completedRequests) return;
    
    const userRequests = truckRequests.filter(function(r) {
      return r.userName === (userData.firstName + " " + userData.lastName) || r.userPhone === userData.phone;
    });
    
    const pending = userRequests.filter(function(r) { return r.status === "pending"; });
    const accepted = userRequests.filter(function(r) { return r.status === "accepted"; });
    const completed = userRequests.filter(function(r) { return r.status === "completed"; });
    
    if (pending.length === 0) {
      pendingRequests.innerHTML = '<p class="no-data">لا توجد طلبات معلقة</p>';
    } else {
      pendingRequests.innerHTML = pending.map(function(request) { return createRequestCard(request, true); }).join('');
    }
    
    if (accepted.length === 0) {
      acceptedRequests.innerHTML = '<p class="no-data">لا توجد طلبات مقبولة</p>';
    } else {
      acceptedRequests.innerHTML = accepted.map(function(request) { return createRequestCard(request); }).join('');
    }
    
    if (completed.length === 0) {
      completedRequests.innerHTML = '<p class="no-data">لا توجد طلبات منجزة</p>';
    } else {
      completedRequests.innerHTML = completed.map(function(request) { return createRequestCard(request); }).join('');
    }
  }
  
  // ===== إنشاء بطاقة طلب =====
  function createRequestCard(request, showActions) {
    var truck = null;
    for (var i = 0; i < trucks.length; i++) {
      if (trucks[i].id === request.assignedTruck) {
        truck = trucks[i];
        break;
      }
    }
    
    return '<div class="request-card status-' + request.status + '">' +
      '<div class="request-header">' +
        '<span class="request-id">طلب #' + request.id.toString().slice(-6) + '</span>' +
        '<span class="request-status status-' + request.status + '">' + getStatusText(request.status) + '</span>' +
      '</div>' +
      '<div class="request-body">' +
        '<p><strong> العنوان:</strong> ' + request.address + '</p>' +
        '<p><strong> نوع المخلفات:</strong> ' + request.wasteType + '</p>' +
        '<p><strong> الكمية:</strong> ' + request.quantity + '</p>' +
        '<p><strong> نوع الشاحنة:</strong> ' + request.requestedTruckType + '</p>' +
        '<p><strong>التاريخ:</strong> ' + request.date + ' الساعة ' + request.time + '</p>' +
        (request.notes ? '<p><strong> ملاحظات:</strong> ' + request.notes + '</p>' : '') +
        (truck ? '<p><strong> الشاحنة:</strong> ' + truck.ownerName + ' (' + truck.type + ')</p>' : '') +
        '<p><strong> الهاتف:</strong> ' + request.userPhone + '</p>' +
      '</div>' +
      (showActions ? '<div class="request-actions"><button class="cancel-request-btn" onclick="cancelRequest(' + request.id + ')" style="background:none; border:1px solid #ef6c6c; color:#ef6c6c; padding:6px 14px; border-radius:30px; cursor:pointer; font-size:11px; margin-top:10px;">❌ إلغاء الطلب</button></div>' : '') +
    '</div>';
  }
  
  function getStatusText(status) {
    if (status === "pending") return "معلق";
    if (status === "accepted") return "مقبول";
    if (status === "completed") return "منجز";
    return status;
  }
  
  // ===== تحميل الشاحنات المتاحة =====
  function loadAvailableTrucks() {
    if (!availableTrucksList) return;
    
    var filter = filterTruckType ? filterTruckType.value : "الكل";
    var filteredTrucks = trucks.filter(function(t) { return t.available === true; });
    
    if (filter !== "الكل") {
      filteredTrucks = filteredTrucks.filter(function(t) { return t.type === filter; });
    }
    
    if (filteredTrucks.length === 0) {
      availableTrucksList.innerHTML = '<p class="no-data">لا توجد شاحنات متاحة حاليا</p>';
    } else {
      availableTrucksList.innerHTML = filteredTrucks.map(function(truck) {
        return '<div class="truck-card">' +
          '<div class="truck-icon"></div>' +
          '<div class="truck-info">' +
            '<h4>' + truck.ownerName + '</h4>' +
            '<p> ' + truck.phone + '</p>' +
            '<p> ' + truck.type + ' - لوحة: ' + truck.plate + '</p>' +
            '<div class="truck-rating"> ' + (truck.rating || 0) + '</div>' +
          '</div>' +
          '<button class="contact-truck-btn" onclick="contactTruck(\'' + truck.phone + '\')" style="background:#2d6a4f; color:white; border:none; padding:8px 18px; border-radius:30px; cursor:pointer; font-size:11px;"> اتصال</button>' +
        '</div>';
      }).join('');
    }
  }
  
  if (filterTruckType) {
    filterTruckType.addEventListener("change", loadAvailableTrucks);
  }
  
  window.contactTruck = function(phone) {
    showToast(" رقم الشاحنة: " + phone);
  };
  
  window.cancelRequest = function(requestId) {
    var index = -1;
    for (var i = 0; i < truckRequests.length; i++) {
      if (truckRequests[i].id === requestId) {
        index = i;
        break;
      }
    }
    if (index !== -1 && truckRequests[index].status === "pending") {
      truckRequests.splice(index, 1);
      localStorage.setItem("truckRequests", JSON.stringify(truckRequests));
      showToast("تم إلغاء الطلب");
      loadRequests();
      updateStats();
    } else {
      showToast("لا يمكن إلغاء هذا الطلب");
    }
  };
  
  // ===== تحديث المكافآت =====
  function updateRewards() {
    if (count) count.textContent = reports.length;
    if (money) money.textContent = balance;
    
    if (remaining) {
      var nextReward = 50 - (reports.length % 50);
      remaining.textContent = nextReward === 50 ? 0 : nextReward;
    }
    
    if (progressFill) {
      var progress = (reports.length % 50) * 2;
      progressFill.style.width = progress + "%";
    }
  }
  
  // ===== تحديث الإحصائيات =====
  function updateStats() {
    if (totalReports) totalReports.textContent = reports.length;
    if (totalBalance) totalBalance.textContent = balance;
    if (totalTruckRequests) totalTruckRequests.textContent = truckRequests.length;
    var completedCount = 0;
    for (var i = 0; i < truckRequests.length; i++) {
      if (truckRequests[i].status === "completed") completedCount++;
    }
    if (completedRequestsCount) completedRequestsCount.textContent = completedCount;
    
    var totalQuantity = 0;
    for (var j = 0; j < reports.length; j++) {
      totalQuantity += getQuantityValue(reports[j].quantity);
    }
    
    if (avgQuantity) {
      var avg = reports.length ? (totalQuantity / reports.length).toFixed(1) : 0;
      avgQuantity.textContent = avg;
    }
    
    var wasteStats = {
      خرسانة: 0,
      طوب: 0,
      أخشاب: 0,
      حجارة: 0,
      رمل: 0,
      حديد: 0
    };
    
    for (var k = 0; k < reports.length; k++) {
      if (wasteStats.hasOwnProperty(reports[k].wasteType)) {
        wasteStats[reports[k].wasteType]++;
      }
    }
    
    if (concreteCount) concreteCount.textContent = wasteStats.خرسانة;
    if (brickCount) brickCount.textContent = wasteStats.طوب;
    if (woodCount) woodCount.textContent = wasteStats.أخشاب;
    if (stoneCount) stoneCount.textContent = wasteStats.حجارة;
    
    var total = reports.length || 1;
    if (concretePercent) concretePercent.style.width = ((wasteStats.خرسانة / total) * 100) + "%";
    if (brickPercent) brickPercent.style.width = ((wasteStats.طوب / total) * 100) + "%";
    if (woodPercent) woodPercent.style.width = ((wasteStats.أخشاب / total) * 100) + "%";
    if (stonePercent) stonePercent.style.width = ((wasteStats.حجارة / total) * 100) + "%";
    
    displayRecentReports();
  }
  
  // ===== عرض آخر البلاغات =====
  function displayRecentReports() {
    if (!recentReports) return;
    
    var lastThree = reports.slice().reverse().slice(0, 3);
    
    if (lastThree.length === 0) {
      recentReports.innerHTML = '<p class="no-data">لا توجد بلاغات بعد</p>';
      return;
    }
    
    recentReports.innerHTML = lastThree.map(function(report) {
      return '<div class="recent-report-item" style="background:white; padding:12px; border-radius:22px; display:flex; align-items:center; gap:12px; margin-bottom:10px;">' +
        '<img src="' + report.image + '" class="report-thumb" alt="صورة البلاغ" style="width:52px; height:52px; border-radius:16px; object-fit:cover;">' +
        '<div class="report-details">' +
          '<h4 style="font-size:13px; margin-bottom:4px; color:#1b4332;">' + (report.address.substring(0, 20) + (report.address.length > 20 ? '...' : '')) + '</h4>' +
          '<p style="font-size:11px; color:#8bbaa3;">' + report.quantity + ' • ' + report.wasteType + '</p>' +
          '<p style="font-size:11px; color:#8bbaa3;">' + report.date + '</p>' +
        '</div>' +
        '<span class="report-type" style="margin-right:auto; padding:4px 10px; background:#e8f5e9; color:#2d6a4f; border-radius:25px; font-size:10px;">' + report.wasteType + '</span>' +
      '</div>';
    }).join('');
  }
  
  // ===== تركيز الخريطة على عين السمارة =====
  function focusMapOnAinSmara() {
    var mapFrame = document.querySelector('.mapFrame');
    if (mapFrame) {
      mapFrame.src = "https://www.openstreetmap.org/export/embed.html?bbox=6.485,36.257,6.525,36.277&amp;layer=mapnik&amp;marker=36.2674,6.50135&amp;lang=ar";
    }
  }
  
  // ===== إظهار رسالة Toast =====
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = "block";
    setTimeout(function() {
      toast.style.display = "none";
    }, 3000);
  }
  
  // ===== التهيئة عند تحميل الصفحة =====
  function initialize() {
    if (userData) {
      app.classList.remove("hidden");
      login.classList.add("hidden");
      splash.classList.add("hidden");
      
      updateUserProfile();
      updateRewards();
      updateStats();
      showPage("home");
      
      setTimeout(focusMapOnAinSmara, 500);
    }
    
    if (statsPage && statsPage.classList.contains("active")) {
      updateStats();
    }
  }
  
  initialize();
  
});