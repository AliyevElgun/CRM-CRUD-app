const API_URL = "https://northwind.vercel.app/api/customers";

const cards = document.getElementById("cards");
const searchInput = document.getElementById("searchInput");
const createBtn = document.getElementById("createBtn");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");
const customerForm = document.getElementById("customerForm");

const companyName = document.getElementById("companyName");
const contactName = document.getElementById("contactName");
const contactTitle = document.getElementById("contactTitle");
const country = document.getElementById("country");
const city = document.getElementById("city");
const region = document.getElementById("region");
const street = document.getElementById("street");
const phone = document.getElementById("phone");
const postalCode = document.getElementById("postalCode");

let customers = [];
let editId = null;

async function getCustomers() {
    const res = await fetch(API_URL);
    customers = await res.json();
    renderCards(customers);
}

function renderCards(data) {
    cards.innerHTML = "";

    data.forEach(item => {
        cards.innerHTML += `
    <div class="group bg-white rounded-[2rem] border border-slate-200/60 p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 hover:-translate-y-1">
            <div class="flex justify-between items-start mb-4">
                <div class="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                    <i data-lucide="building-2" class="text-slate-400 group-hover:text-indigo-600 w-6 h-6"></i>
                </div>
                <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button onclick="editCustomer('${item.id}')" class="p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                        <i data-lucide="pencil" class="w-4 h-4"></i>
                     </button>
                     <button onclick="deleteCustomer('${item.id}')" class="p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                     </button>
                </div>
            </div>

            <h2 class="text-lg font-bold text-slate-800 mb-1 truncate">${item.companyName || "-"}</h2>
            <p class="text-indigo-600 text-sm font-medium mb-4">${item.contactName || "-"}</p>

            <div class="space-y-3 pt-4 border-t border-slate-50">
                <div class="flex items-center gap-3 text-slate-500 text-sm">
                    <i data-lucide="briefcase" class="w-4 h-4 text-slate-400"></i>
                    <span>${item.contactTitle || "-"}</span>
                </div>
                <div class="flex items-center gap-3 text-slate-500 text-sm">
                    <i data-lucide="map-pin" class="w-4 h-4 text-slate-400"></i>
                    <span>${item.address?.city || "-"}, ${item.address?.country || "-"}</span>
                </div>
            </div>
        </div>
    `;
    });

    lucide.createIcons();
}

function openModal() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeModalFunc() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    customerForm.reset();
    editId = null;
}

createBtn.addEventListener("click", () => {
    modalTitle.textContent = "Create Customer";
    openModal();
});


closeModal.addEventListener("click", closeModalFunc);
cancelBtn.addEventListener("click", closeModalFunc);

modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModalFunc();
});

customerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        companyName: companyName.value,
        contactName: contactName.value,
        contactTitle: contactTitle.value,
        address: {
            street: street.value,
            city: city.value,
            region: region.value,
            postalCode: postalCode.value,
            country: country.value,
            phone: phone.value
        }
    };

    if (editId) {
        await fetch(`${API_URL}/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    } else {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    }

    closeModalFunc();
    getCustomers();
});


function editCustomer(id) {
    const c = customers.find(x => x.id == id);
    if (!c) return;

    editId = id;
    modalTitle.textContent = "Edit Customer";

    companyName.value = c.companyName || "";
    contactName.value = c.contactName || "";
    contactTitle.value = c.contactTitle || "";
    country.value = c.address?.country || "";
    city.value = c.address?.city || "";
    region.value = c.address?.region || "";
    street.value = c.address?.street || "";
    phone.value = c.address?.phone || "";
    postalCode.value = c.address?.postalCode || "";

    openModal();
}


async function deleteCustomer(id) {
    if (!confirm("Məlumat silinsin?")) return;

    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    getCustomers();
}

searchInput.addEventListener("input", () => {
    const val = searchInput.value.toLowerCase();
    const filtered = customers.filter(x =>
        x.companyName?.toLowerCase().includes(val)
    );
    renderCards(filtered);
});


getCustomers();