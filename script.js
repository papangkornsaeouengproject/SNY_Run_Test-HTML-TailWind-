let data = [
  { name: "สมชาย ใจดี", email: "somchai@example.com" },
  { name: "สมหญิง สายสมร", email: "somying@example.com" },
  { name: "วิชัย เก่งงาน", email: "wichai@example.com" },
  { name: "กิตติพงษ์ สุขใจ", email: "kittipong@example.com" },
  { name: "พรทิพย์ งามสง่า", email: "porntip@example.com" },
  { name: "อดิศักดิ์ รุ่งเรือง", email: "adisak@example.com" },
  { name: "ชลธิชา สวยสด", email: "cholticha@example.com" },
  { name: "ณัฐพล ใจกล้า", email: "natthaphon@example.com" },
  { name: "สายฝน เย็นฉ่ำ", email: "saifon@example.com" },
  { name: "ปวีณา น่ารัก", email: "paweena@example.com" }
];

let editIndex = -1;

const form = document.getElementById("dataForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const tableBody = document.getElementById("dataTable");

function renderTable() {
  tableBody.innerHTML = "";
  data.forEach((item, index) => {
    tableBody.innerHTML += `
      <tr class="hover:bg-gray-50">
        <td class="border px-4 py-2">${index + 1}</td>
        <td class="border px-4 py-2">${item.name}</td>
        <td class="border px-4 py-2">${item.email}</td>
        <td class="border px-4 py-2 space-x-2">
          <button onclick="editData(${index})" class="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg">
            ✏️ แก้ไข
          </button>
          <button onclick="deleteData(${index})" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg">
            🗑️ ลบ
          </button>
        </td>
      </tr>
    `;
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value;
  const email = emailInput.value;

  if (editIndex === -1) {
    data.push({ name, email });
  } else {
    data[editIndex] = { name, email };
    editIndex = -1;
  }

  form.reset();
  renderTable();
});

function editData(index) {
  nameInput.value = data[index].name;
  emailInput.value = data[index].email;
  editIndex = index;
}

function deleteData(index) {
  data.splice(index, 1);
  renderTable();
}

// โหลดข้อมูลครั้งแรก
renderTable();
