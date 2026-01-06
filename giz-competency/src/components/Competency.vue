<template>
  <div>
    <div class="content">
      <h1>Search by competency</h1>
      <p class="custom-data-table">Here you can filter consultants by competencies. The competencies you can search for
        are keywords that are stored in SAP and by means of which the consultants are
        linked according to the competence hierarchy. If two or more filters are used, the filters will by default be
        connected by AND. <br>
        In addition, a free text search is available. Please note that the Search for competencies" is not an AI that
        searches the CVs for possible keywords.
        This is the possibility to search for the stored hierarchy, by means of which reviewers are linked.
      </p>
    </div>
    <!-- Search bar component-->
    <div>
      <v-btn class="me-2 text-none" :ripple="false" variant="tonal"
        style="background-color:rgb(194, 0, 0);color: white; margin-bottom: 5px;margin-left: 15px;border-radius: 10px;"
        text="New search" height="38" />
      <v-card variant="outlined" class="search-card">
        <h2 style="    font-size: 81.25%;">Search for competencies</h2>
        <div class="search-bar">
          <v-text-field v-model="search" :label="!search ? 'Search by name' : ''"
            :prepend-inner-icon="!search ? 'mdi-magnify' : ''" hide-details single-line density="compact"
            variant="outlined" class="custom-search"></v-text-field>
          <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="    border-radius: 6px;
    border: solid 0px;
    font-family: Arial;
    font-weight: bold;
    color: #ffffff;
    background: #C20000;
    padding: 6px 8px 6px 8px;
    margin-right: 5px;
    margin-bottom: 8px;
    text-decoration: none;
    " text="Search" @click="searchConsultantsbyany()" />
        </div>
      </v-card>
    </div>
    <!-- Form component -->
    <div class="form-component">
      <h1>OR</h1>
      <v-card variant="outlined" class="form-card">
        <v-form>
          <v-row class="mb-3" align="center">
            <!-- Type of Competency -->
            <v-col cols="10">
              <div class="d-flex align-center">
                <span class="me-2 select-title" style="font-size: 81.25%;">Type of Competency</span>
                <v-select v-model="filters.typeOfCompetency" :items="competencyTypes" item-title="text"
                  item-props="value" variant="outlined" class="flex-grow-1 select-drop" hide-details density="compact"
                  :label="filters.typeOfCompetency ? '' : 'Please select'"></v-select>
                <v-btn class="ms-2 icon" @click="clearField('typeOfCompetency')" v-if="filters.typeOfCompetency"
                  variant="text">
                  <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px;" />
                </v-btn>
              </div>
            </v-col>
          </v-row>

          <v-row class="mb-3" align="center">
            <!-- Professional Field -->
            <v-col cols="10">
              <div class="d-flex align-center">
                <span class="me-2 select-title" style="    font-size: 81.25%;">Professional Field</span>
                <v-select v-model="filters.professionalField" :items="professionalFields" item-title="text"
                  item-props="value" variant="outlined" class="flex-grow-1 select-drop" hide-details density="compact"
                  :label="filters.professionalField ? '' : 'Please select'"></v-select>
                <v-btn class="ms-2 icon" @click="clearField('professionalField')" v-if="filters.professionalField"
                  variant="text">
                  <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px;" />
                </v-btn>
              </div>
            </v-col>
          </v-row>

          <v-row class="mb-3" align="center">
            <!-- Focal Topic -->
            <v-col cols="10">
              <div class="d-flex align-center">
                <span class="me-2 select-title" style="    font-size: 81.25%;">Focal Topic</span>
                <v-select v-model="filters.focalTopic" :items="focalTopics" item-title="text" item-props="value"
                  variant="outlined" class="flex-grow-1 select-drop" hide-details density="compact"
                  :label="filters.focalTopic ? '' : 'Please select'"></v-select>
                <v-btn class="ms-2 icon" @click="clearField('focalTopic')" v-if="filters.focalTopic" variant="text">
                  <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px;" />
                </v-btn>
              </div>
            </v-col>
          </v-row>
          <v-row class="mb-3" align="center">
            <!-- specialization -->
            <v-col cols="10">
              <div class="d-flex align-center">
                <span class="me-2 select-title" style="    font-size: 81.25%;">Specialization</span>
                <v-select v-model="filters.specialization" :items="specializations" item-title="text" item-props="value"
                  variant="outlined" class="flex-grow-1 select-drop" hide-details density="compact"
                  :label="filters.specialization ? '' : 'Please select'"></v-select>
                <v-btn class="ms-2 icon-spec" @click="addFilter" variant="text">
                  <v-icon>mdi-plus</v-icon>
                </v-btn>
                <span style="color: #c20000; font-weight: 500;font-size: 81.25%; margin-bottom: 8px;">Add filter</span>
              </div>
            </v-col>
          </v-row>
          <v-row class="mb-3" align="center" v-for="(field, index) in additionalFields" :key="index">
            <v-col cols="10">
              <div class="d-flex align-center">
                <span class="me-2 select-title">Filter {{ index + 1 }}</span>
                <v-text-field v-model="field.value" variant="outlined"
                  :placeholder="field.value ? '' : 'Enter filter value'" class="flex-grow-1 select-drop" hide-details
                  density="compact"></v-text-field>
                <v-btn class="ms-2 icon" @click="removeField(index)" variant="text">
                  <img src="../assets/close.png" alt="Close" style="width: 26px; height: 26px;" />
                </v-btn>
              </div>
            </v-col>
          </v-row>
          <!-- Core Consultant Checkbox -->
          <v-row align="center">
            <v-col cols="10">
              <div class="check">
                <span class="me-2 check-title" style="font-size: 81.25%;">Search for Core Consultants Only</span>
                <v-checkbox v-model="filters.coreConsultantOnly" class="check-box" color="rgb(194, 0, 0)"></v-checkbox>
              </div>
            </v-col>
          </v-row>
        </v-form>
      </v-card>

    </div>
    <!-- Results -->
    <div id="target-section">
      <!-- BTN of the results -->
      <div v-if="showbtn" style="width:100%; padding: 3% 45%;">
        <v-btn class="me-2 text-none" :ripple="false" variant="tonal"
          style="background-color:rgb(194, 0, 0);color: white;padding: 10px;" height="45" @click="showtable">
          Show {{ sum }} results
        </v-btn>
      </div>
      <!-- Table -->
      <div v-if="showtab" class="content">
        <v-data-table :headers="headers" :items="consultants" hide-default-footer disable-pagination
          class="custom-data-table" hover>
          <!-- Header Slot -->
          <template v-slot:headers>
            <tr>
              <th v-for="header in headers" :key="header.title"
                style="font-weight: bold; padding: 10px; text-align: center; border-bottom: 1px solid black; ">
                {{ header.title }}
              </th>
            </tr>
          </template>

          <!-- Row Slot -->
          <template v-slot:item="{ item }">
            <tr @click="handleRowClick(item)"
              style="cursor: pointer; border-top: 1px solid black; border-bottom: 1px solid black; line-height: 1.7;">
              <td class="dark-grey"
                style="cursor: pointer; border-top: 1px solid black; border-bottom: 1px solid black;"><a href="" style="    color: #c30f08;
    display: inline;
    cursor: pointer;
    text-decoration: none;
    font-weight: bold;">{{ item.firstname }} {{ item.surname }}</a></td>
              <td class="light-grey"
                style="cursor: pointer; border-top: 1px solid black; border-bottom: 1px solid black;">{{ item.email }}
              </td>
              <td class="light-grey"
                style="cursor: pointer; border-top: 1px solid black; border-bottom: 1px solid black;">
                <ul style="padding: 20px;"
                  v-if="JSON.parse(item.competency_center)[0] === '' || item.competency_center == '[]'">
                  <li>--</li>
                </ul>
                <ul style="padding: 20px;" v-else>
                  <li v-for="(value, index) in JSON.parse(item.competency_center)" :key="index">
                    {{ value }}
                  </li>
                </ul>
              </td>
            </tr>
          </template>
        </v-data-table>


      </div>
      <!-- Details dialog -->
      <div v-if="showdetails">
        <div class="text-center pa-4">
          <v-dialog v-model="showdetails" transition="dialog-bottom-transition" scrollable width="70%">
            <v-card>
              <v-toolbar height="40" class="toolbar">
                <v-toolbar-title style="font-weight: bold; font-size: 1.03em;">Detail view</v-toolbar-title>
                <v-spacer></v-spacer>
                <v-btn class="ms-2 icon-close" @click="showdetails = false" variant="text" size="35">
                  <v-icon>mdi-close</v-icon>
                </v-btn>
              </v-toolbar>
              <v-row>
                <v-col cols="6">
                  <v-row>
                    <v-col cols="6">
                      <v-list>
                        <p class="title">Firstname:</p>
                        <p class="title">Name:</p>
                        <p class="title">Postcode, city:</p>
                        <p class="title">Street, No.:</p>
                        <p class="title">Country:</p>
                        <p class="title">Birthdate:</p>
                      </v-list>
                    </v-col>
                    <v-col cols="6">
                      <v-list>
                        <p class="value">{{ consultantData.firstname || '--' }}</p>
                        <p class="value">{{ consultantData.surname || '--' }}</p>
                        <p class="value">{{ consultantData.postcode || '--' }} {{ consultantData.city }}</p>
                        <p class="value">{{ consultantData.street || '--' }}</p>
                        <p class="value">{{ consultantData.country || '--' }}</p>
                        <p class="value">{{ formatDate(consultantData.birthdate) || '--' }}</p>
                      </v-list>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="6">
                      <p class="title">E-Mail:</p>
                      <p class="title">Tel. landline:</p>
                      <p class="title">Tel, mobile:</p>
                      <p class="title">CVs:</p>
                    </v-col>
                    <v-col cols="6">
                      <p class="value">{{ consultantData.email || '--' }}</p>
                      <p class="value">{{ consultantData.tel_landline || '--' }}</p>
                      <p class="value">{{ consultantData.tel_mobile || '--' }}</p>
                      <p @click="downloadAttachment(getFileName(consultantData.cv))">
                        <a class="value-cv">{{ consultantData.cv || '--' }}</a>
                      </p>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col>
                      <p class="title">Reference:</p>
                      <ul class="list-item"
                        v-if="JSON.parse(consultantData.competency_center)[0] === '' || consultantData.competency_center == '[]'">
                        <li>--</li>
                      </ul>
                      <ul v-else class="list-item">
                        <li v-for="(value, index) in JSON.parse(consultantData.competency_center)" :key="index">
                          {{ value }}
                        </li>
                      </ul>
                    </v-col>

                  </v-row>
                  <v-row>
                    <v-col>
                      <p class="title">last change:</p>
                    </v-col>
                    <v-col>
                      <p class="value">{{ formatDate(consultantData.updated_at) }}</p>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col>
                  <v-list>
                    <v-list-item>
                      <p class="title">Competencies:</p>
                    </v-list-item>
                    <ul class="list-item"
                      v-if="JSON.parse(consultantData.competencies)[0] === '' || consultantData.competencies == '[]'">
                      <li>--</li>
                    </ul>
                    <ul v-else class="list-item">
                      <li v-for="(value, index) in JSON.parse(consultantData.competencies)" :key="index">
                        {{ value }}
                      </li>
                    </ul>
                  </v-list>
                </v-col>
              </v-row>
              <v-divider></v-divider>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn class="me-2 text-none" :ripple="false" variant="tonal"
                  style="background-color:rgb(194, 0, 0);color: white;border-radius: 10px;" text="Close" height="38"
                  @click="showdetails = false" />
                <v-btn class="me-2 text-none" :ripple="false" variant="tonal"
                  style="background-color:rgb(194, 0, 0);color: white;border-radius: 10px;" text="Press" height="38"
                  @click="showdetails = false" />
              </v-card-actions>
            </v-card>
          </v-dialog>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      search: '',
      showbtn: false,
      showtab: false,
      showdetails: false,
      sum: 0,
      attachmentUrl: '',
      filters: {
        typeOfCompetency: null,
        professionalField: null,
        focalTopic: null,
        specialization: null,
        coreConsultantOnly: false,
      },
      competencyTypes: [],
      professionalFields: [],
      focalTopics: [],
      specializations: [],
      additionalFields: [],
      headers: [{ title: "Name", value: "fullname", sortable: true, align: "start", },
      { title: "Email", value: "email", sortable: true, align: "start", },
      { title: "Reference", value: "competency_center" },],
      consultants: [],
      consultantData: {},
    };
  },
  watch: {
    filters: {
      handler(newVal, oldVal) {
        // React to changes in the whole object
        console.log("Filters object changed", { oldVal, newVal });
        this.searchConsultants();
      },
      deep: true, // Needed to watch nested objects
    },
    "filters.typeOfCompetency": function (newVal, oldVal) {
      console.log(`typeOfCompetency changed from "${oldVal}" to "${newVal}"`);
      this.filters.professionalField = null;
      this.filters.focalTopic = null;
      this.fetchprofessional();

    },
    "filters.professionalField": function (newVal, oldVal) {
      console.log(`professionalField changed from "${oldVal}" to "${newVal}"`);
      this.filters.focalTopic = null;
      this.fetchfocal();
    },
    "filters.focalTopic": function (newVal, oldVal) {
      console.log(`focalTopic changed from "${oldVal}" to "${newVal}"`);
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
    formatDate(dateString) {
      const date = new Date(dateString);
      const options = { day: '2-digit', month: 'short', year: 'numeric' };
      return date.toLocaleDateString('en-US', options);
    },
    showtable() {
      this.showbtn = false;
      this.showtab = true;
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
        const result = await this.$axios.get('GCP/types/');
        this.competencyTypes = result.map(item => ({
          value: item['id'],
          text: item['name'],
        }));
      } catch (error) {
        console.error('Error fetching competencyTypes:', error);
      }
    },
    async fetchprofessional() {
      console.log(this.typeOfCompetency);
      if (!this.filters.typeOfCompetency) {
        try {
          const result = await this.$axios.get(`GCP/professional-fields/`);
          this.professionalFields = result.map(item => ({
            value: item['id'],
            text: item['name'],
          }));
        } catch (error) {
          console.error('Error fetching professionalFields:', error);
        }
      }
      else {
        try {
          const result = await this.$axios.get(`GCP/professional-fields/bytype/${this.filters.typeOfCompetency}/`);
          this.professionalFields = result.map(item => ({
            value: item['id'],
            text: item['name'],
          }));
        } catch (error) {
          console.error('Error fetching professionalFields:', error);
        }
      }

    },
    async fetchfocal() {
      if (this.filters.professionalField && this.filters.typeOfCompetency) {
        try {
          const result = await this.$axios.get(`GCP/focal-topics/byprofessionalf/${this.filters.professionalField}/`);
          this.focalTopics = result.map(item => ({
            value: item['id'],
            text: item['name'],
          }));
        } catch (error) {
          console.error('Error fetching focalTopics:', error);
        }
      } else {
        try {
          const result = await this.$axios.get(`GCP/focal-topics/`);
          this.focalTopics = result.map(item => ({
            value: item['id'],
            text: item['name'],
          }));
        } catch (error) {
          console.error('Error fetching focalTopics:', error);
        }
      }

    },
    async fetchspec() {
      try {
        const result = await this.$axios.get('GCP/specialization/');
        this.specializations = result.map(item => ({
          value: item['id'],
          text: item['name'],
        }));
      } catch (error) {
        console.error('Error fetching specializations:', error);
      }
    },
    async searchConsultants() {
      try {
        // Build the query string
        const params = this.filters;
        // Make the GET request
        const response = await this.$axios.get(
          'GCP/consultants/search/', { params });

        // Handle the response
        console.log("Response:", response);
        this.consultants = response;
        this.sum = response.length;
        if (response.length == 0) {
          this.message = "no data available";
          this.showbtn = false;
        }
        else {
          this.showbtn = true;
          this.$nextTick(() => {
            this.scrollToSection();
          });

        }
      } catch (error) {
        console.error("Error fetching consultants:", error);
      }
    },
    async searchConsultantsbyany() {
      try {
        // Build the query string
        const params = {
          query: this.search,
        };
        // Make the GET request
        const response = await this.$axios.get(
          'GCP/consultants/search/competency/', { params });

        // Handle the response
        console.log("Response:", response);
        this.consultants = response;
        this.sum = response.length;
        if (response.length == 0) {
          this.message = "no data available";
          this.showbtn = false;
        }
        else {
          this.showbtn = true;
          this.$nextTick(() => {
            this.scrollToSection();
          });

        }
      } catch (error) {
        console.error("Error fetching consultants:", error);
      }
    },
    scrollToSection() {
      const section = document.getElementById("target-section");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    },
    async handleRowClick(item) {
      this.consultantData = item;
      this.showdetails = true;
    },
    getFileName(fileUrl) {
      return fileUrl.split('/').pop();
    },
    async downloadAttachment(fileName) {
      try {
        const response = await this.$axios.get(`GCP/consultants/attachments/${fileName}/`, {
          responseType: 'blob',
        });
        const fileType = response['type'];
        const blob = new Blob([response], { type: fileType });
        // Create a URL for the blob
        this.attachmentUrl = URL.createObjectURL(blob);
        // Check if it's a PDF or PNG
        if (fileType === 'application/pdf' || fileType === 'image/png') {
          // Open in a new tab
          window.open(this.attachmentUrl, '_blank');
        } else {
          // Provide download link
          const link = document.createElement('a');
          link.href = this.attachmentUrl;
          link.download = `attachment.${fileType.split('/')[1]}`; // Use the appropriate extension
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } catch (error) {
        console.error("Error fetching attachment:", error);
      }
    },
  },
  mounted() {
    this.fetchtypes();
    this.fetchprofessional();
    this.fetchfocal();
    this.fetchspec();

  },
}
</script>
<style scoped>
.content {
  padding: 15px;
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 83.25%;
  line-height: 140%;
}

h1 {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

h2 {
  font-size: 17px;
  font-weight: bold;
  padding-left: 20px;
}

p {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
}

.search {
  width: 50%;
}

.search-bar {
  display: flex;
  width: 70%;
  align-items: center;
  gap: 10px;

}

.search-card {
  width: 60%;
  padding: 35px 10px;
  margin: 15px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
  border-radius: 10px;
  border-color: rgba(172, 165, 165, 0.555);
}

.form-component {
  padding-left: 15px;

}

.form-card {
  width: 60%;
  padding: 3%;
  border-radius: 10px;
  border-color: rgba(172, 165, 165, 0.555);
}

.select-title {
  width: 30%;
}

.select-drop {
  width: 30%;
  --v-field-height: 10px;
  /* Adjust the height here */
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-bottom: 8px;
  background-color: FloralWhite;

}

.v-btn {
  min-width: 36px;
  height: 36px;
}

.flex-grow-1 {
  flex-grow: 1;
}

.check {
  display: flex;
  align-items: center;
}

.check-title {
  text-align: center;
}

.check-box {
  height: 60px;
}

.icon {
  padding: 0px;
}

.icon-spec {
  background-color: rgb(194, 0, 0);
  color: white;
  margin: 0px 5px;
  border-radius: 10px;
  padding: 0px;
  margin-bottom: 8px;
}

.v-data-table-header th {
  cursor: pointer;
  position: relative;
}

.v-data-table-header th .v-icon {
  margin-left: 5px;
}

.v-data-table-header th.active-asc .v-icon {
  color: red;
}

.v-data-table-header th.active-desc .v-icon {
  color: black;
}

.sort-icons {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.sort-icons v-icon {
  cursor: pointer;
}

.clickable-row:hover {
  background-color: #f5f5f5;
}

.toolbar {
  margin: 5px;
  border-radius: 10px;
  width: auto;
  padding: 5px;
}

.icon-close {
  background-color: rgb(194, 0, 0);
  color: white;
  margin-right: 15px;
  border-radius: 10px;
}

.title {
  font-weight: bold;
  padding: 0%;
  margin-bottom: 5px;
  margin-left: 20px;
}

.value {
  padding: 0%;
  margin-bottom: 5px;
}

.list-item {
  margin-left: 7%;
}

a {
  cursor: pointer;
  color: rgb(194, 0, 0);
}

.table-consultant {
  width: 96%;
  margin: 2%;
}

.custom-data-table {
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 99.25%;
  line-height: 140%;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-weight: bold;
  text-rendering: optimizeLegibility;
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 1.12em;
  line-height: 140%;
  display: block;
  font-size: 1.17em;
  margin-block-start: 1em;
  margin-block-end: 1em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
  unicode-bidi: isolate;
}

.custom-search {
  --v-field-height: 20px;
  /* Adjust the height here */
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-bottom: 8px;
  background-color: FloralWhite;
}

.content {
  padding: 15px;
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 83.25%;
  line-height: 140%;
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
  width: 30%;
}

.search-bar {
  display: flex;
  width: 60%;
  align-items: center;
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

.clickable-row:hover {
  background-color: #f5f5f5;
}

.toolbar {
  margin: 5px;
  border-radius: 10px;
  width: auto;
  padding: 5px;
  background-color: #f1f1f1;
}

.icon-close {
  background-color: rgb(194, 0, 0);
  color: white;
  margin-right: 15px;
  border-radius: 10px;
}

.title {
  font-weight: bold;
  padding: 0%;
  margin-left: 20px;
  margin-bottom: 0px;
}

.title-com {
  font-weight: bold;
  padding: 0%;
  margin-bottom: 0px;
}

.value {
  padding: 0%;
  margin-bottom: 0px;
}

.light-grey {
  background-color: #f9f9f9;
  border-top: 1px solid black;
}

.dark-grey {
  background-color: #f1f1f1;
}

.custom-data-table {
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 99.25%;
  line-height: 140%;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-weight: bold;
  text-rendering: optimizeLegibility;
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 1.12em;
  line-height: 140%;
  display: block;
  font-size: 1.17em;
  margin-block-start: 1em;
  margin-block-end: 1em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
  unicode-bidi: isolate;
}

.custom-search {
  --v-field-height: 20px;
  /* Adjust the height here */
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-bottom: 8px;
  background-color: FloralWhite;
}
</style>