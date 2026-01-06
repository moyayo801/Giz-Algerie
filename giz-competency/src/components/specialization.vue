<template>
  <div class="conatiner">
    <!-- Table -->
    <div>
      <v-card flat>
        <template v-slot:text>
          <div class="d-flex align-center" style="width: 500px; margin-bottom: 40px">
            <span class="me-2 select-title">Type of Competency</span>
            <v-select v-model="filters.typeOfCompetency" :items="competencyTypes" style="padding-left: 40px"
              item-title="text" item-props="value" variant="outlined" class="flex-grow-1 select-drop" hide-details
              density="compact"></v-select>

            <v-btn class="ms-2 icon" @click="clearField('typeOfCompetency')" v-if="filters.typeOfCompetency"
              variant="text">
              <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px" />
            </v-btn>
          </div>
          <div class="d-flex align-center" style="width: 500px; margin-bottom: 40px">
            <span class="me-2 select-title">Professional Field</span>
            <v-select v-model="filters.professionalField" :items="professionalFields" style="padding-left: 92px"
              item-title="text" item-props="value" variant="outlined" class="flex-grow-1 select-drop" hide-details
              density="compact"></v-select>
            <v-btn class="ms-2 icon" @click="clearField('professionalField')" v-if="filters.professionalField"
              variant="text">
              <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px" />
            </v-btn>
          </div>
          <div class="d-flex align-center" style="width: 500px; margin-bottom: 40px">
            <span class="me-2 select-title">Focal Topic</span>
            <v-select v-model="filters.focalTopic" :items="focalTopics" item-title="text" item-props="value"
              variant="outlined" class="flex-grow-1 select-drop" hide-details density="compact"></v-select>
            <v-btn class="ms-2 icon" @click="clearField('focalTopic')" v-if="filters.focalTopic" variant="text">
              <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px" />
            </v-btn>
          </div>

          <div class="d-flex justify-space-between align-center">
            <v-text-field v-model="search" placeholder="Search for focal topics"
              :prepend-inner-icon="!search ? 'mdi-magnify' : ''" hide-details single-line density="compact"
              variant="outlined" class="search"></v-text-field>

            <v-btn class="me-2 text-none" :ripple="false" prepend-icon="mdi-plus" variant="tonal" style="
                background-color: rgb(194, 0, 0);
                color: white;
                width: 90px;
              " text="Add" height="45" @click="showDialog = true" />
          </div>
        </template>
        <div v-if="loading" style="width: 100%; padding: 5% 50%">
          <v-progress-circular :size="40" :width="4" color="rgb(194, 0, 0)" indeterminate></v-progress-circular>
        </div>
        <!-- Dropdown for Type Selection -->

        <!-- Add Form -->
        <div v-if="showAddForm" class="d-flex justify-space-evenly align-center">
          <v-text-field v-model="newPro" placeholder="add a new focal topic" hide-details single-line style="
              background-color: antiquewhite;
              color: black;
              width: 90px;
              margin-bottom: 30px;
              margin-top: 30px;
            " density="compact" variant="outlined" class="search"></v-text-field>

          <v-btn class="me-2 text-none" :ripple="false" prepend-icon="mdi-check" variant="tonal" style="
              background-color: rgb(194, 0, 0);
              color: white;
              width: 90px;
              margin-bottom: 30px;
              margin-top: 30px;
            " text="submit" height="45" @click="addPro" :disabled="!newPro" />
        </div>
        <v-dialog v-model="showDialog" persistent max-width="600px">
          <v-card>
            <v-card-title>Add New Specialization</v-card-title>

            <v-card-text>
              <div class="d-flex align-center" style="width: 500px; margin-bottom: 40px">
                <span class="me-2 select-title">Type of Competency</span>
                <v-select v-model="filters.typeOfCompetency" :items="competencyTypes" style="padding-left: 40px"
                  item-title="text" item-props="value" variant="outlined" class="flex-grow-1 select-drop" hide-details
                  density="compact"></v-select>

                <v-btn class="ms-2 icon" @click="clearField('typeOfCompetency')" v-if="filters.typeOfCompetency"
                  variant="text">
                  <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px" />
                </v-btn>
              </div>
              <div class="d-flex align-center" style="width: 500px; margin-bottom: 40px">
                <span class="me-2 select-title">Professional Field</span>
                <v-select v-model="filters.professionalField" :items="professionalFields" style="padding-left: 92px"
                  item-title="text" item-props="value" variant="outlined" class="flex-grow-1 select-drop" hide-details
                  density="compact"></v-select>
                <v-btn class="ms-2 icon" @click="clearField('professionalField')" v-if="filters.professionalField"
                  variant="text">
                  <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px" />
                </v-btn>
              </div>
              <div class="d-flex align-center" style="width: 500px; margin-bottom: 40px">
                <span class="me-2 select-title">Focal Topic</span>
                <v-select v-model="filters.focalTopic" :items="focalTopics" item-title="text" item-props="value"
                  variant="outlined" class="flex-grow-1 select-drop" hide-details density="compact"></v-select>
                <v-btn class="ms-2 icon" @click="clearField('focalTopic')" v-if="filters.focalTopic" variant="text">
                  <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px" />
                </v-btn>
              </div>
              <v-text-field v-model="newPro" placeholder="add a new Specialization" hide-details single-line
                density="compact" variant="outlined" class="search-add"
                style="background-color: antiquewhite; color: black"></v-text-field>
            </v-card-text>
            <v-card-actions>
              <v-btn color="rgb(194, 0, 0)" text @click="showDialog = false">
                Cancel
              </v-btn>
              <v-btn color="rgb(194, 0, 0)" text :disabled="!newPro" @click="addPro">
                Submit
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <div>
          <v-data-table :headers="headers" :items="specializations" :search="search"
            style="margin: 12px; margin-top: 30px">
            <template v-slot:[`item.actions`]="{ item }">
              <v-icon v-if="editingId !== item.value" @click="startEdit(item)">mdi-pencil</v-icon>
              <v-icon v-if="editingId === item.value" @click="saveEdit(item)" color="green">mdi-check</v-icon>
              <v-divider vertical thickness="20"></v-divider>
              <v-icon v-if="editingId === item.value" @click="cancelEdit">mdi-close</v-icon>
              <v-divider vertical thickness="20"></v-divider>
              <v-icon @click="deleteType(item)" color="rgb(194, 0, 0)">mdi-delete</v-icon>
            </template>

            <!-- Editable Type Column -->
            <template v-slot:[`item.text`]="{ item }">
              <v-text-field v-if="editingId === item.value" v-model="editedType" hide-details single-line style="
                  background-color: antiquewhite;
                  color: black;
                  width: 210px;
                  margin-bottom: 0px;
                  margin-top: 00px;
                " density="compact" variant="outlined"></v-text-field>
              <span v-else>{{ item.text }}</span>
            </template>
          </v-data-table>
        </div>
      </v-card>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      newPro: "",
      search: "",
      loading: false,
      showbtn: true,
      showtab: false,
      showDialog: false,
      editingId: null, // Track the currently edited item ID
      editedType: "", // Store the edited value temporarily
      sum: 10,
      showAddForm: false,
      headers: [
        { align: "start", key: "value", sortable: false, title: "Id" },
        {
          align: "start",
          key: "text",
          sortable: false,
          title: "Specializations",
        },
        { key: "actions", title: "", align: "center", sortable: false },
      ],
      competencyTypes: [],
      selectedType: null,
      filters: {
        typeOfCompetency: null,
        professionalField: null,
        focalTopic: null,
        specialization: null,
        coreConsultantOnly: false,
      },
      professionalFields: [],
      focalTopics: [],
      specializations: [],
    };
  },
  mounted() {
    this.fetchtypes();
    this.fetchprofessional();
    this.fetchfocal();
    this.fetchspec();
  },
  watch: {
    filters: {
      handler(newVal, oldVal) {
        // React to changes in the whole object
        console.log("Filters object changed", { oldVal, newVal });
      },
      deep: true, // Needed to watch nested objects
    },
    "filters.typeOfCompetency": function (newVal, oldVal) {
      console.log(`typeOfCompetency changed from "${oldVal}" to "${newVal}"`);
      this.fetchprofessional();
    },
    "filters.professionalField": function (newVal, oldVal) {
      console.log(`professionalField changed from "${oldVal}" to "${newVal}"`);
      this.fetchfocal();
    },
    "filters.focalTopic": function (newVal, oldVal) {
      console.log(`focalTopic changed from "${oldVal}" to "${newVal}"`);
      this.fetchspec();
    },
    "filters.specialization": function (newVal, oldVal) {
      console.log(`specialization changed from "${oldVal}" to "${newVal}"`);
    },
    "filters.coreConsultantOnly": function (newVal, oldVal) {
      console.log(`coreConsultantOnly changed from "${oldVal}" to "${newVal}"`);
      this.searchConsultants();
    },
  },

  methods: {
    async fetchfocal() {
      if (this.filters.professionalField && this.filters.typeOfCompetency) {
        try {
          const result = await this.$axios.get(
            `GCP/focal-topics/byprofessionalf/${this.filters.professionalField}/`
          );
          this.focalTopics = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching focalTopics:", error);
        }
      } else {
        try {
          const result = await this.$axios.get(`GCP/focal-topics/`);
          this.focalTopics = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching focalTopics:", error);
        }
      }
    },
    async fetchspec() {
      if (
        this.filters.focalTopic
      ) {
        try {
          const result = await this.$axios.get(
            `GCP/specializations/focal_topic/${this.filters.focalTopic}/`
          );
          this.specializations = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching specialization:", error);
        }
      } else {
        try {
          const result = await this.$axios.get(`GCP/specialization/`);
          this.specializations = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching specializations:", error);
        }
      }
    },

    setComponent() {
      this.$emit("update-parent", "add");
    },
    toggleAddForm() {
      this.showAddForm = !this.showAddForm;
    },
    clearField(field) {
      this.filters[field] = null;
    },
    addFilter() {
      this.additionalFields.push({ value: "" });
    },
    removeField(index) {
      this.additionalFields.splice(index, 1);
    },

    async fetchtypes() {
      try {
        const result = await this.$axios.get("GCP/types/");
        this.competencyTypes = result.map((item) => ({
          value: item["id"],
          text: item["name"],
        }));
      } catch (error) {
        console.error("Error fetching competencyTypes:", error);
      }
    },
    async fetchprofessional() {
      console.log(this.typeOfCompetency);
      if (!this.filters.typeOfCompetency) {
        try {
          const result = await this.$axios.get(`GCP/professional-fields/`);
          this.professionalFields = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching professionalFields:", error);
        }
      } else {
        try {
          const result = await this.$axios.get(
            `GCP/professional-fields/bytype/${this.filters.typeOfCompetency}/`
          );
          this.professionalFields = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching professionalFields:", error);
        }
      }
    },

    async addPro() {
      if (!this.newPro) return; // Prevent API call if newPro is empty
      if (this.filters.focalTopic == null) {
        alert(`please select the focal topic for "${this.newPro}" first`)
        return;
      }
      try {
        this.loading = true; // Show loading indicator

        // Make API POST call
        const response = await this.$axios.post(
          "GCP/specializations/create/",
          { name: this.newPro, focal_topic: this.filters.focalTopic },
          {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          }
        );
        const newItem = response.data || response; // Adjust if necessary

        // Append the new type to the competencyTypes array
        this.specializations.push({
          value: newItem.id || newItem["id"], // Ensure we access the correct keys
          text: newItem.name || newItem["name"],
        });

        // Clear input field and hide form
        this.newPro = "";
        this.showAddForm = false;
        this.showDialog = false;

        // Notify the user (optional, using toast)
        this.$toast.success("specialization added successfully!");
      } catch (error) {
        console.error("Error adding specialization:", error);
        this.$toast.error("Failed to add specialization. Please try again.");
      } finally {
        this.loading = false; // Hide loading indicator
      }
    },
    startEdit(item) {
      this.editingId = item.value;
      this.editedType = item.text;
    },
    cancelEdit() {
      this.editingId = null;
      this.editedType = "";
    },
    async saveEdit(item) {
      if (!this.editedType || this.editedType === item.text) {
        this.cancelEdit();
        return;
      }
      try {
        this.loading = true;
        const payload = {
          name: this.editedType,
        };
        console.log(payload);
        const response = await this.$axios.patch(
          `GCP/specializations/${item.value}/update/`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          }
        );

        // Update local array
        const index = this.specializations.findIndex(
          (type) => type.value === item.value
        );
        if (index !== -1) {
          this.specializations[index].text = response.name;
        }

        this.$toast.success("specialization updated successfully!");
      } catch (error) {
        console.error("Error updating specialization:", error);
        this.$toast.error("Failed to update specialization.");
      } finally {
        this.loading = false;
        this.cancelEdit();
      }
    },
    async deleteType(item) {
      if (confirm(`Are you sure you want to delete "${item.text}"?`)) {
        try {
          // Send delete request to API
          await this.$axios.delete(
            `GCP/specializations/${item.value}/delete/`,
            {
              headers: {
                Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
              },
            }
          );

          // Remove the item from the list
          this.specializations = this.specializations.filter(
            (type) => type.value !== item.value
          );

          this.$toast.success("specialization deleted successfully!");
        } catch (error) {
          console.error("Error deleting specialization:", error);
          this.$toast.error(
            "Failed to delete specialization. Please try again."
          );
        }
      }
    },
  },
};
</script>
<style scoped>
.container {
  width: 50%;
  position: relative;
  right: 10px;
}

.content {
  padding: 15px;
}

h1 {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

h2 {
  font-size: 20px;
  font-weight: bold;
  margin-top: 20px;
}

p {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
}

a {
  cursor: pointer;
  color: rgb(194, 0, 0);
}

.search {
  max-width: 30%;
  width: 30%;
}

.search-bar {
  display: flex;
  width: 40%;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.always-show-icons th {
  position: relative;
}

.always-show-icons th .b-table-sort-icon {
  opacity: 1 !important;
  visibility: visible !important;
  right: 0.5rem;
  position: absolute;
}
</style>
