var fullNameInput = document.getElementById("fullName");
var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var currentIndex = null;
var phoneInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var favoriteInput = document.getElementById("isFavorite");
var totalContacts = document.getElementById("totalContacts");
var contactsCount = document.getElementById("contactsCount");
var rowData = document.getElementById("rowData");
var favoritesList = document.getElementById("favoritesList");
var favoritesCount = document.getElementById("favoritesCount");
var searchInput = document.getElementById("searchInput");
var contactForm = document.getElementById("contactForm");
var contactModal = document.getElementById("addContactModal");

var contactList = [];
var savedContacts = localStorage.getItem("contacts");

if (savedContacts !== null) {
  contactList = JSON.parse(savedContacts);
}
updateContactCount();
displayContact();

function saveContact() {
  var contact = {
    userName: fullNameInput.value.trim(),
    userPhone: phoneInput.value.trim(),
    userEmail: emailInput.value.trim(),
    userAddress: addressInput.value.trim(),
    userFavorite: favoriteInput.checked,
  };

  if (contact.userName === "") {
    Swal.fire({
      icon: "error",
      title: "Name is required",
      text: "Please enter the contact's name.",
    });

    return;
  }
  var nameRegex = /^[a-zA-Zء-غف-ي ]{2,50}$/;

  if (!nameRegex.test(contact.userName)) {
    Swal.fire({
      icon: "error",
      title: "Invalid name",
      text: "Use 2 to 50 letters and spaces for the contact's name.",
    });

    return;
  }

  var phoneRegex = /^(01|(\+20|0020|20)1)[0125][0-9]{8}$/;

  if (!phoneRegex.test(contact.userPhone)) {
    Swal.fire({
      icon: "error",
      title: "Invalid phone number",
      text: "Enter a valid Egyptian mobile number, such as 01012345678.",
    });

    return;
  }

  var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (contact.userEmail && !emailRegex.test(contact.userEmail)) {
    Swal.fire({
      icon: "error",
      title: "Invalid email address",
      text: "Please enter a valid email address, such as ahmed@example.com.",
    });

    return;
  }

  var successTitle;

  if (currentIndex === null) {
    contactList.push(contact);
    successTitle = "Contact added successfully";
  } else {
    var selectedContact = contactList[currentIndex];

    selectedContact.userName = contact.userName;
    selectedContact.userPhone = contact.userPhone;
    selectedContact.userEmail = contact.userEmail;
    selectedContact.userAddress = contact.userAddress;
    selectedContact.userFavorite = contact.userFavorite;

    successTitle = "Contact updated successfully";
  }
  localStorage.setItem("contacts", JSON.stringify(contactList));
  updateContactCount();
  displayContact();
  contactForm.reset();

  contactModal.addEventListener(
    "hidden.bs.modal",
    function () {
      Swal.fire({
        icon: "success",
        title: successTitle,
        timer: 2000,
        showConfirmButton: false,
      });
    },
    { once: true },
  );

  bootstrap.Modal.getInstance(contactModal).hide();

  console.log(contactList.length, contactList);
}

saveContactBtn.addEventListener("click", saveContact);
updateContactBtn.addEventListener("click", saveContact);

function updateContactCount() {
  totalContacts.textContent = contactList.length;
  contactsCount.textContent = contactList.length;
}

function displayContact() {
  rowData.textContent = "";

  var searchText = searchInput.value.trim().toLowerCase();

  for (let i = 0; i < contactList.length; i++) {
    var contact = contactList[i];

    var isMatch =
      contact.userName.toLowerCase().includes(searchText) ||
      contact.userPhone.includes(searchText) ||
      contact.userEmail.toLowerCase().includes(searchText);

    if (!isMatch) {
      continue;
    }
    var column = document.createElement("div");
    column.className = "col-md-6";

    var card = document.createElement("div");
    card.className = "contact-card";

    card.innerHTML = `
  <div class="contact-header">
    <div class="contact-avatar bg-primary"></div>
    <div class="contact-info">
      <h4></h4>
    </div>
  </div>
`;

    var nameParts = contact.userName.trim().split(/\s+/);
    var initials = nameParts[0].charAt(0);

    if (nameParts.length > 1) {
      initials += nameParts[1].charAt(0);
    }

    var avatar = card.querySelector(".contact-avatar");
    avatar.textContent = initials.toUpperCase();
    card.querySelector("h4").textContent = contact.userName;

    if (contact.userFavorite) {
      avatar.classList.add("favorite");
    }
    var details = document.createElement("div");
    details.className = "contact-details";

    var phoneLink = document.createElement("a");
    phoneLink.className = "contact-detail phone text-decoration-none";
    phoneLink.href = "tel:" + contact.userPhone;
    phoneLink.innerHTML = '<i class="fas fa-phone"></i><span></span>';
    phoneLink.querySelector("span").textContent = contact.userPhone;
    details.appendChild(phoneLink);

    if (contact.userEmail) {
      var emailLink = document.createElement("a");
      emailLink.className = "contact-detail email text-decoration-none";
      emailLink.href = "mailto:" + contact.userEmail;
      emailLink.innerHTML = '<i class="fas fa-envelope"></i><span></span>';
      emailLink.querySelector("span").textContent = contact.userEmail;
      details.appendChild(emailLink);
    }

    if (contact.userAddress) {
      var addressRow = document.createElement("div");
      addressRow.className = "contact-detail address";
      addressRow.innerHTML =
        '<i class="fas fa-map-marker-alt"></i><span></span>';
      addressRow.querySelector("span").textContent = contact.userAddress;
      details.appendChild(addressRow);
    }

    card.appendChild(details);

    var actions = document.createElement("div");
    actions.className = "contact-actions";

    var callAction = document.createElement("a");
    callAction.className = "contact-action call text-decoration-none";
    callAction.href = phoneLink.href;
    callAction.title = "Call " + contact.userName;
    callAction.setAttribute("aria-label", callAction.title);
    callAction.innerHTML = '<i class="fas fa-phone"></i>';
    actions.appendChild(callAction);

    if (contact.userEmail) {
      var emailAction = document.createElement("a");
      emailAction.className = "contact-action email text-decoration-none";
      emailAction.href = emailLink.href;
      emailAction.title = "Email " + contact.userName;
      emailAction.setAttribute("aria-label", emailAction.title);
      emailAction.innerHTML = '<i class="fas fa-envelope"></i>';
      actions.appendChild(emailAction);
    }

    card.appendChild(actions);

    var favoriteBtn = document.createElement("button");
    favoriteBtn.type = "button";
    favoriteBtn.className = "contact-action favorite";
    favoriteBtn.innerHTML = contact.userFavorite
      ? '<i class="fas fa-star text-warning"></i>'
      : '<i class="far fa-star"></i>';

    favoriteBtn.title = contact.userFavorite
      ? "Remove from favorites"
      : "Add to favorites";

    favoriteBtn.setAttribute("aria-label", favoriteBtn.title);

    favoriteBtn.addEventListener("click", function () {
      toggleFavorite(i);
    });

    actions.appendChild(favoriteBtn);

    var editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "contact-action";
    editBtn.innerHTML = '<i class="fas fa-edit"></i>';
    editBtn.title = "Edit " + contact.userName;
    editBtn.setAttribute("aria-label", editBtn.title);

    editBtn.addEventListener("click", function () {
      editContact(i);
    });

    actions.appendChild(editBtn);

    var deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "contact-action delete";
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.title = "Delete " + contact.userName;
    deleteBtn.setAttribute("aria-label", deleteBtn.title);

    deleteBtn.addEventListener("click", function () {
      deleteContact(i);
    });

    actions.appendChild(deleteBtn);

    column.appendChild(card);
    rowData.appendChild(column);
  }
  if (rowData.children.length === 0) {
    var message = document.createElement("p");
    message.className = "alert alert-light text-center mb-0";
    message.textContent = searchText
      ? "No contacts found"
      : "Click Add Contact to add your first contact.";

    rowData.appendChild(message);
  }

  displayFavorites();
}

searchInput.addEventListener("input", displayContact);

function deleteContact(index) {
  Swal.fire({
    title: "Delete contact?",
    text:
      "Are you sure you want to delete " + contactList[index].userName + "?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Delete",
    cancelButtonText: "Cancel",
  }).then(function (result) {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("contacts", JSON.stringify(contactList));
      displayContact();
      updateContactCount();
    }
  });
}

function editContact(index) {
  currentIndex = index;
  var contact = contactList[index];

  fullNameInput.value = contact.userName;
  phoneInput.value = contact.userPhone;
  emailInput.value = contact.userEmail;
  addressInput.value = contact.userAddress || "";
  favoriteInput.checked = contact.userFavorite === true;

  saveContactBtn.classList.add("d-none");
  updateContactBtn.classList.remove("d-none");

  bootstrap.Modal.getOrCreateInstance(contactModal).show();
}

contactModal.addEventListener("hidden.bs.modal", function () {
  currentIndex = null;
  contactForm.reset();
  updateContactBtn.classList.add("d-none");
  saveContactBtn.classList.remove("d-none");
});

function toggleFavorite(index) {
  var contact = contactList[index];

  contact.userFavorite = !contact.userFavorite;

  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
}

function displayFavorites() {
  favoritesList.textContent = "";
  var count = 0;

  for (var i = 0; i < contactList.length; i++) {
    var contact = contactList[i];

    if (!contact.userFavorite) {
      continue;
    }

    count++;

    var item = document.createElement("div");
    item.className = "border rounded-3 p-2 mb-2";

    var name = document.createElement("strong");
    name.textContent = contact.userName;

    var phoneLink = document.createElement("a");
    phoneLink.className = "d-block";
    phoneLink.href = "tel:" + contact.userPhone;
    phoneLink.textContent = "📞 " + contact.userPhone;

    item.appendChild(name);
    item.appendChild(phoneLink);
    favoritesList.appendChild(item);
  }

  favoritesCount.textContent = count;

  if (count === 0) {
    favoritesList.textContent = "No favorites yet";
  }
}
