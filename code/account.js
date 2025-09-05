// Lấy các phần tử DOM
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalForm = document.getElementById('modal-form');
const closeModal = document.getElementById('close-modal');

// Các phần tử thông tin
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');
const userPhone = document.getElementById('user-phone');
const bankName = document.getElementById('bank-name');
const bankAccount = document.getElementById('bank-account');
const shippingAddress = document.getElementById('shipping-address');

// Các trường trong modal
const modalName = document.getElementById('modal-name');
const modalEmail = document.getElementById('modal-email');
const modalPhone = document.getElementById('modal-phone');
const modalBankName = document.getElementById('modal-bank-name');
const modalBankAccount = document.getElementById('modal-bank-account');
const modalShippingAddress = document.getElementById('modal-shipping-address');

// Nút chỉnh sửa
const editUserInfo = document.getElementById('edit-user-info');

// Hàm mở modal
function openModal() {
  modalTitle.textContent = "Chỉnh sửa thông tin";

  // Điền thông tin hiện tại vào modal
  modalName.value = userName.textContent;
  modalEmail.value = userEmail.textContent;
  modalPhone.value = userPhone.textContent;
  modalBankName.value = bankName.textContent;
  modalBankAccount.value = bankAccount.textContent;
  modalShippingAddress.value = shippingAddress.textContent;

  modal.style.display = 'flex';
}

// Hàm đóng modal
function closeModalHandler() {
  modal.style.display = 'none';
}

// Xử lý lưu thay đổi
modalForm.addEventListener('submit', function (event) {
  event.preventDefault();

  // Cập nhật thông tin trên giao diện
  userName.textContent = modalName.value;
  userEmail.textContent = modalEmail.value;
  userPhone.textContent = modalPhone.value;
  bankName.textContent = modalBankName.value;
  bankAccount.textContent = modalBankAccount.value;
  shippingAddress.textContent = modalShippingAddress.value;

  // Lưu thông tin vào localStorage
  const userInfo = {
    name: modalName.value,
    email: modalEmail.value,
    phone: modalPhone.value,
    bankName: modalBankName.value,
    bankAccount: modalBankAccount.value,
    shippingAddress: modalShippingAddress.value,
  };

  localStorage.setItem("userInfo", JSON.stringify(userInfo));

  // Đóng modal
  closeModalHandler();
});

// Đóng modal khi nhấn nút hủy
closeModal.addEventListener('click', closeModalHandler);

// Xử lý chỉnh sửa thông tin người dùng
editUserInfo.addEventListener('click', openModal);

// Tự động cập nhật thông tin từ localStorage khi tải trang
document.addEventListener('DOMContentLoaded', function () {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  if (userInfo) {
    userName.textContent = userInfo.name || "Chưa cập nhật";
    userEmail.textContent = userInfo.email || "Chưa cập nhật";
    userPhone.textContent = userInfo.phone || "Chưa cập nhật";
    bankName.textContent = userInfo.bankName || "Chưa cập nhật";
    bankAccount.textContent = userInfo.bankAccount || "Chưa cập nhật";
    shippingAddress.textContent = userInfo.shippingAddress || "Chưa cập nhật";
  }
});