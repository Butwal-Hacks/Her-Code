let petData = {
  name: 'Max',
  species: 'Dog',
  breed: 'Golden Retriever',
  age: '3 years',
  weight: '32 kg',
  owner: 'Sarah Johnson',
  contact: '+1 (555) 123-4567',
  notes: 'Max is up to date with all vaccinations. Has a mild allergy to chicken. Requires regular exercise and a grain-free diet. Last checkup on December 15, 2025.'
};

// Open edit modal
function openEditModal() {
  document.getElementById('editName').value = petData.name;
  document.getElementById('editSpecies').value = petData.species;
  document.getElementById('editBreed').value = petData.breed;
  document.getElementById('editAge').value = petData.age;
  document.getElementById('editWeight').value = petData.weight;
  document.getElementById('editOwner').value = petData.owner;
  document.getElementById('editContact').value = petData.contact;
  document.getElementById('editNotes').value = petData.notes;
  
  document.getElementById('editModal').classList.add('active');
}

// Close edit modal
function closeEditModal() {
  document.getElementById('editModal').classList.remove('active');
}

// Save pet profile
function savePetProfile(event) {
  event.preventDefault();
  
  petData.name = document.getElementById('editName').value;
  petData.species = document.getElementById('editSpecies').value;
  petData.breed = document.getElementById('editBreed').value;
  petData.age = document.getElementById('editAge').value;
  petData.weight = document.getElementById('editWeight').value;
  petData.owner = document.getElementById('editOwner').value;
  petData.contact = document.getElementById('editContact').value;
  petData.notes = document.getElementById('editNotes').value;
  
  // Update display
  document.getElementById('petName').textContent = petData.name;
  document.getElementById('petSpecies').textContent = petData.species;
  document.getElementById('petBreed').textContent = petData.breed;
  document.getElementById('petAge').textContent = petData.age;
  document.getElementById('petWeight').textContent = petData.weight;
  document.getElementById('ownerName').textContent = petData.owner;
  document.getElementById('ownerContact').textContent = petData.contact;
  document.getElementById('medicalNotes').textContent = petData.notes;
  
  closeEditModal();
  
  // Show success message
  alert('Pet profile updated successfully!');
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('editModal');
  if (event.target === modal) {
    closeEditModal();
  }
}