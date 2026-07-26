const transferForm = document.getElementById("transferForm");
const transferMessage = document.getElementById("transferMessage");

transferForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const receiver = document.getElementById("receiver").value.trim();
    const amount = document.getElementById("amount").value;

    if (!receiver || !amount || Number(amount) <= 0) {
        transferMessage.style.display = "block";
        transferMessage.textContent = "Please enter valid transfer details.";
        return;
    }

    transferMessage.style.display = "block";
    transferMessage.textContent =
        `Demo payment of ₹${Number(amount).toLocaleString("en-IN")} is ready for ${receiver}.`;

    transferForm.reset();
});const actionModal = document.getElementById("actionModal");
const closeModal = document.getElementById("closeModal");
const modalConfirm = document.getElementById("modalConfirm");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const actionContent = {
    "add-money": {
        title: "Add Money",
        text: "This is a demo wallet action. No real money will be added."
    },
    "send-money": {
        title: "Send Money",
        text: "Use the transfer form above to test the demo payment flow."
    },
    "history": {
        title: "Transaction History",
        text: "Your recent demo transactions are displayed below."
    }
};

document.querySelectorAll(".wallet-action-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;
        const content = actionContent[action];

        modalTitle.textContent = content.title;
        modalText.textContent = content.text;
        actionModal.classList.add("active");
    });
});

function hideModal() {
    actionModal.classList.remove("active");
}

closeModal.addEventListener("click", hideModal);
modalConfirm.addEventListener("click", hideModal);

actionModal.addEventListener("click", (event) => {
    if (event.target === actionModal) {
        hideModal();
    }
});

const scanBtn = document.getElementById("scanBtn");
const scanMessage = document.getElementById("scanMessage");

scanBtn.addEventListener("click", () => {
    scanMessage.textContent =
        "Demo scanner opened successfully. Camera access is not required.";
});

const viewAllBtn = document.getElementById("viewAllBtn");
const extraTransactions = document.querySelectorAll(".extra-transaction");

viewAllBtn.addEventListener("click", () => {
    const isExpanded = viewAllBtn.classList.toggle("expanded");

    extraTransactions.forEach((transaction) => {
        transaction.classList.toggle("show", isExpanded);
    });

    viewAllBtn.innerHTML = isExpanded
        ? 'Show Less <i class="fa-solid fa-arrow-up"></i>'
        : 'View All <i class="fa-solid fa-arrow-right"></i>';
});