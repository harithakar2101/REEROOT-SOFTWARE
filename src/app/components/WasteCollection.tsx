import { useState } from "react";
import { Building2, Plus, Upload, Trash2, Edit, X, Check } from "lucide-react";

interface Company {
  id: string;
  name: string;
  contact: string;
  location: string;
  wasteAvailable: number;
}

export function WasteCollection() {
  const [companies, setCompanies] = useState<Company[]>([
    { id: "1", name: "PrintCo Industries", contact: "John Doe", location: "Mumbai", wasteAvailable: 450 },
    { id: "2", name: "Paper Press Ltd", contact: "Jane Smith", location: "Delhi", wasteAvailable: 320 },
    { id: "3", name: "Metro Graphics", contact: "Mike Johnson", location: "Bangalore", wasteAvailable: 580 },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    location: "",
    wasteAvailable: "",
  });

  const handleAddCompany = () => {
    if (!formData.name || !formData.contact || !formData.location || !formData.wasteAvailable) {
      alert("Please fill all fields");
      return;
    }

    const newCompany: Company = {
      id: Date.now().toString(),
      name: formData.name,
      contact: formData.contact,
      location: formData.location,
      wasteAvailable: parseInt(formData.wasteAvailable),
    };

    setCompanies([...companies, newCompany]);
    setFormData({ name: "", contact: "", location: "", wasteAvailable: "" });
    setShowForm(false);
  };

  const handleUpdateWaste = (id: string) => {
    const quantity = prompt("Enter new waste quantity (kg):");
    if (quantity && !isNaN(parseInt(quantity))) {
      setCompanies(companies.map(c =>
        c.id === id ? { ...c, wasteAvailable: parseInt(quantity) } : c
      ));
    }
  };

  const handleDeleteCompany = (id: string) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      setCompanies(companies.filter(c => c.id !== id));
    }
  };

  const handleEditCompany = (company: Company) => {
    setFormData({
      name: company.name,
      contact: company.contact,
      location: company.location,
      wasteAvailable: company.wasteAvailable.toString(),
    });
    setEditingId(company.id);
    setShowForm(true);
  };

  const handleSaveEdit = () => {
    if (!formData.name || !formData.contact || !formData.location || !formData.wasteAvailable) {
      alert("Please fill all fields");
      return;
    }

    setCompanies(companies.map(c =>
      c.id === editingId
        ? {
            ...c,
            name: formData.name,
            contact: formData.contact,
            location: formData.location,
            wasteAvailable: parseInt(formData.wasteAvailable),
          }
        : c
    ));
    setFormData({ name: "", contact: "", location: "", wasteAvailable: "" });
    setShowForm(false);
    setEditingId(null);
  };

  const handleCancel = () => {
    setFormData({ name: "", contact: "", location: "", wasteAvailable: "" });
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-900">Waste Collection</h1>
          <p className="text-zinc-600 mt-1">Manage printing companies and waste availability</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          <Plus className="w-5 h-5" />
          Register Company
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <div className="text-sm text-zinc-600 mb-2">Total Companies</div>
          <div className="text-3xl font-semibold text-zinc-900">{companies.length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <div className="text-sm text-zinc-600 mb-2">Total Waste Available</div>
          <div className="text-3xl font-semibold text-zinc-900">
            {companies.reduce((sum, c) => sum + c.wasteAvailable, 0)} kg
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <div className="text-sm text-zinc-600 mb-2">Average per Company</div>
          <div className="text-3xl font-semibold text-zinc-900">
            {companies.length > 0 ? Math.round(companies.reduce((sum, c) => sum + c.wasteAvailable, 0) / companies.length) : 0} kg
          </div>
        </div>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl border border-zinc-200 mb-6 shadow-lg">
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">
            {editingId ? "Edit Company" : "Register New Company"}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-zinc-700 mb-2">Company Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="Enter company name"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-700 mb-2">Contact Person</label>
              <input
                type="text"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="Enter contact name"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-700 mb-2">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="Enter location"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-700 mb-2">Waste Quantity (kg)</label>
              <input
                type="number"
                value={formData.wasteAvailable}
                onChange={(e) => setFormData({ ...formData, wasteAvailable: e.target.value })}
                className="w-full px-3 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="Enter quantity"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={editingId ? handleSaveEdit : handleAddCompany}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
            >
              <Check className="w-4 h-4" />
              {editingId ? "Update Company" : "Save Company"}
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 border border-zinc-300 rounded-lg hover:bg-zinc-50 transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-zinc-200 shadow-lg">
        <div className="p-6 border-b border-zinc-200">
          <h2 className="text-lg font-semibold text-zinc-900">Registered Companies</h2>
        </div>
        <div className="divide-y divide-zinc-200">
          {companies.length === 0 ? (
            <div className="p-12 text-center">
              <Building2 className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
              <p className="text-zinc-600">No companies registered yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-4 text-zinc-900 hover:underline"
              >
                Register your first company
              </button>
            </div>
          ) : (
            companies.map((company) => (
              <div key={company.id} className="p-6 flex items-center justify-between hover:bg-zinc-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl">
                    <Building2 className="w-6 h-6 text-violet-600" />
                  </div>
                  <div>
                    <div className="font-medium text-zinc-900">{company.name}</div>
                    <div className="text-sm text-zinc-600 mt-1">
                      {company.contact} • {company.location}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div>
                    <div className="text-sm text-zinc-600">Waste Available</div>
                    <div className="text-2xl font-semibold text-zinc-900">{company.wasteAvailable} kg</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdateWaste(company.id)}
                      className="flex items-center gap-2 px-4 py-2 border border-zinc-300 rounded-lg hover:bg-zinc-50 transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      Update
                    </button>
                    <button
                      onClick={() => handleEditCompany(company)}
                      className="p-2 border border-zinc-300 rounded-lg hover:bg-zinc-50 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteCompany(company.id)}
                      className="p-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
