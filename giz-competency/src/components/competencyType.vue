<template>
  <div class="conatiner">
    <!-- Table -->
    <div>
      <v-card flat>
        <template v-slot:text>
          <div class="d-flex justify-space-between align-center">
            <v-text-field v-model="search" placeholder="Search the type"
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
        <!-- Add Form -->
        <div v-if="showAddForm" class="d-flex justify-space-evenly align-center">
          <v-text-field v-model="newType" placeholder="add a type" hide-details single-line style="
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
            " text="submit" height="45" @click="addType" :disabled="!newType" />
        </div>
        <v-dialog v-model="showDialog" persistent max-width="500px">
          <v-card>
            <v-card-title>Add New Type</v-card-title>
            <v-card-text>
              <v-text-field v-model="newType" placeholder="Add a type" hide-details single-line density="compact"
                variant="outlined" class="search-add"
                style="background-color: antiquewhite; color: black"></v-text-field>
            </v-card-text>
            <v-card-actions>
              <v-btn color="rgb(194, 0, 0)" text @click="showDialog = false">
                Cancel
              </v-btn>
              <v-btn color="rgb(194, 0, 0)" text :disabled="!newType" @click="addType">
                Submit
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

        <div>
          <v-data-table :headers="headers" :items="competencyTypes" :search="search"
            style="margin: 12px; margin-top: 30px">
            <template v-slot:[`item.actions`]="{ item }">
              <v-icon v-if="editingId !== item.id" @click="startEdit(item)">mdi-pencil</v-icon>
              <v-icon v-if="editingId === item.id" @click="saveEdit(item)" color="green">mdi-check</v-icon>
              <v-divider vertical thickness="20"></v-divider>
              <v-icon v-if="editingId === item.id" @click="cancelEdit">mdi-close</v-icon>
              <v-divider vertical thickness="20"></v-divider>
              <v-icon @click="deleteType(item)" color="rgb(194, 0, 0)">mdi-delete</v-icon>
            </template>

            <!-- Editable Type Column -->
            <template v-slot:[`item.type`]="{ item }">
              <v-text-field v-if="editingId === item.id" v-model="editedType" hide-details single-line style="
                  background-color: antiquewhite;
                  color: black;
                  width: 210px;
                  margin-bottom: 0px;
                  margin-top: 00px;
                " density="compact" variant="outlined"></v-text-field>
              <span v-else>{{ item.type }}</span>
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
      newType: "",
      search: "",
      loading: false,
      showbtn: true,
      showDialog: false,
      showtab: false,
      editingId: null, // Track the currently edited item ID
      editedType: "", // Store the edited value temporarily
      sum: 10,
      showAddForm: false,
      headers: [
        { align: "start", key: "id", sortable: false, title: "Id" },
        {
          align: "start",
          key: "type",
          sortable: false,
          title: "Competency Type",
        },
        { key: "actions", title: "", align: "center", sortable: false },
      ],
      competencyTypes: [],
    };
  },
  mounted() {
    this.fetchtypes();
  },

  methods: {
    setComponent() {
      this.$emit("update-parent", "add");
    },
    toggleAddForm() {
      this.showAddForm = !this.showAddForm;
    },
    async fetchtypes() {
      try {
        const result = await this.$axios.get("GCP/types/");
        this.competencyTypes = result.map((item) => ({
          id: item["id"],
          type: item["name"],
        }));
      } catch (error) {
        console.error("Error fetching competencyTypes:", error);
      }
    },
    async addType() {
      if (!this.newType) return; // Prevent API call if newType is empty
      try {
        this.loading = true; // Show loading indicator

        // Make API POST call
        const response = await this.$axios.post(
          "GCP/types/create/",
          { name: this.newType }, // The request body
          {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Authorization header
            },
          }
        );

        const newItem = response.data || response; // Adjust if necessary

        // Append the new type to the competencyTypes array
        this.competencyTypes.push({
          id: newItem.id || newItem["id"], // Ensure we access the correct keys
          type: newItem.name || newItem["name"],
        });

        // Clear input field and hide form
        this.newType = "";
        this.showAddForm = false;
        this.showDialog = false;
      } catch (error) {
        console.error("Error adding type:", error);
      } finally {
        this.loading = false; // Hide loading indicator
      }
    },
    startEdit(item) {
      this.editingId = item.id;
      this.editedType = item.type;
    },
    cancelEdit() {
      this.editingId = null;
      this.editedType = "";
    },
    async saveEdit(item) {
      if (!this.editedType || this.editedType === item.type) {
        this.cancelEdit();
        return;
      }
      try {
        this.loading = true;
        const payload = { name: this.editedType };
        const response = await this.$axios.put(
          `GCP/types/${item.id}/update/`,
          payload, // The request body
          {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Authorization header
            },
          }
        );

        // Update local array
        const index = this.competencyTypes.findIndex(
          (type) => type.id === item.id
        );
        if (index !== -1) {
          this.competencyTypes[index].type = response.name;
        }

        this.$toast.success("Type updated successfully!");
      } catch (error) {
        console.error("Error updating type:", error);
        this.$toast.error("Failed to update type.");
      } finally {
        this.loading = false;
        this.cancelEdit();
      }
    },
    async deleteType(item) {
      if (confirm(`Are you sure you want to delete "${item.type}"?`)) {
        try {
          // Send delete request to API
          await this.$axios.delete(`GCP/types/${item.id}/delete/`, {
            headers: {
              Authorization: `Bearer ${this.$store.state.accessToken}`, // Add the token to the Authorization header
            },
          });

          // Remove the item from the list
          this.competencyTypes = this.competencyTypes.filter(
            (type) => type.id !== item.id
          );

          this.$toast.success("Type deleted successfully!");
        } catch (error) {
          console.error("Error deleting type:", error);
          this.$toast.error("Failed to delete type. Please try again.");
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
  max-width: 40%;
  width: 40%;
}

.search-add {
  max-width: 90%;
  width: 90%;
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
