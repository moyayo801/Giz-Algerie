<template>
  <div class="">
    <!-- <div id="pageIndex" class="testAnm">I</div> -->
    <div id="wrapper">
      <div class="wrapperContent">
        <!-- b:: content area -->
        <!-- Accessibility -->
        <div id="content">
          <!-- <div id="actusername" class="testAnm"></div> -->
          <!--  ########################## GutachterDB-Panel Start ##################################################################### -->

          <div class="mainFrame" id="accessContent">
            <div id="dialogDetails"></div>

            <!-- ################ Suche nach Kompetenzen ###############  -->
            <div id="searchKPanel" class="panel" style="display: block">
              <hr width="100%" />
              <div class="datamenu">
                <a class="searchN"><span data-i18n="[html]searchPanel.txt_sName" @click="navigateToPage('home')">Search
                    by name</span></a>
                |
                <span data-i18n="[html]searchPanel.txt_sSkill">Search by competency</span>
                |
                <a @click="navigateToPage('support')" class="support">Login</a>
              </div>
              <br />
              <h3 style="margin-top: 14.56px; margin-bottom: 14.56px" data-i18n="searchPanel.txt_termsOfUse_sTitle">
                GIZ Internal Terms of Use National Consultancy Database
              </h3>
              <div v-html="content"></div>
              <p></p>
              <h3 style="margin-top: 14.56px; margin-bottom: 14.56px" data-i18n="[html]searchPanel.txt_sSkill">
                Search by competency
              </h3>
              <span data-i18n="[html]searchPanel.txt_sSkill_help">Here you can filter consultants by competencies. The
                competencies you can search for are keywords that are stored in
                SAP and by means of which the consultants are linked according
                to competency. You can build search filters according to the
                competence hierarchy. If two or more filters are used, the
                filters will by default be connected by AND.<br />In addition, a
                free text search is available. Please note that the „Search for
                competencies“ is not an AI that searches the CVs for possible
                keywords. This is the possibility to search for the stored
                keywords without a competence hierarchy, by means of which
                reviewers are linked.</span>
              <p></p>
              <div class="errmsg"></div>
              <div id="dialogResKpanel"></div>
              <div id="searchApp"></div>
              <div>
                <button @click="clearfilter" type="button" id="clearSearch" class="buttonred">
                  <span data-i18n="searchPanel.txt_newSearch">New search</span>
                </button>
              </div>
              <div style="display: flex" class="searchBySkills">
                <label for="skillsName">
                  <span data-i18n="searchPanel.txt_textSearch">Search for competencies</span>
                </label>
                <input v-model="search" list="skillsList" style="width: 42%" id="skillsName" type="text"
                  name="skillsName" size="40" class="form-control" autocomplete="off" />
                <!-- Datalist for Suggestions -->
                <datalist style="background-color: FloralWhite" id="skillsList">
                  <option style="background-color: FloralWhite" v-for="(suggestion, index) in combinedSuggestions"
                    :key="index" :value="suggestion.text"></option>
                </datalist>
                <input @click="searchConsultantsbyany" style="height: 20px; margin-left: 5px" type="button"
                  id="searchName" class="buttonred" data-i18n="[value]searchPanel.txt_search" value="Search" />
              </div>
              <div id="fTsearchCriteria"></div>
              <p>
                <b style="margin-top: 20px" data-i18n="searchPanel.txt_or">OR</b>
              </p>
              <table class="skillsTable">
                <tbody>
                  <tr>
                    <td>
                      <div id="label_lev1" data-i18n="searchPanel.txt_labLev1">
                        Type of competency
                      </div>
                    </td>
                    <td style="display: flex; margin-top: 10px" colspan="2">
                      <select v-model="filters.typeOfCompetency" class="form-control selWidth" id="lev1" name="lev1">
                        <option selected disabled hidden style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: small;
                          ">
                          Please select
                        </option>
                        <option style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: small;
                          " v-for="competency in competencyTypes" :key="competency.value" :value="competency.value">
                          {{ competency.text }}
                        </option>
                      </select>
                      <img @click="clearField('typeOfCompetency')" src="../assets/del.gif" id="resetSkillMenu1"
                        style="" />
                    </td>
                  </tr>
                  <tr id="level2">
                    <td>
                      <div id="label_lev2" data-i18n="searchPanel.txt_labLev2">
                        Professional field
                      </div>
                    </td>
                    <td style="display: flex" colspan="2">
                      <select class="form-control selWidth" id="lev2" name="lev2" v-model="filters.professionalField">
                        <option selected disabled hidden style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: small;
                          ">
                          Please select
                        </option>
                        <option style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: small;
                          " v-for="field in professionalFields" :key="field.value" :value="field.value">
                          {{ field.text }}
                        </option>
                      </select>
                      <img @click="clearField('professionalField')" src="../assets/del.gif" id="resetSkillMenu2"
                        style="" />
                    </td>
                  </tr>
                  <tr id="level3">
                    <td>
                      <div id="label_lev3" data-i18n="searchPanel.txt_labLev3">
                        Focal topic
                      </div>
                    </td>
                    <td style="display: flex" colspan="2">
                      <select class="form-control selWidth" id="lev3" name="lev3" v-model="filters.focalTopic">
                        <option style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: small;
                          " v-for="topic in focalTopics" :key="topic.value" :value="topic.value">
                          {{ topic.text }}
                        </option>
                        <option selected disabled hidden style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: small;
                          ">
                          Please select
                        </option>
                      </select>
                      <img @click="clearField('focalTopic')" src="../assets/del.gif" id="resetSkillMenu3" style="" />
                    </td>
                  </tr>
                  <tr id="level4">
                    <td>
                      <div id="label_lev4" data-i18n="searchPanel.txt_labLev4">
                        Specialization
                      </div>
                    </td>
                    <td style="display: flex">
                      <select class="form-control selWidth" id="lev4" name="lev4" v-model="filters.specialization">
                        <option selected disabled hidden style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: 81.25%;
                          ">
                          Please select
                        </option>
                        <option style="
                            font-family: Arial, Helvetica, sans-serif;
                            font-size: small;
                          " v-for="specialization in specializations" :key="specialization.value"
                          :value="specialization.value">
                          {{ specialization.text }}
                        </option>
                      </select>
                      <img @click="clearField('specialization')" src="../assets/del.gif" id="resetSkillMenu4"
                        style="" />
                    </td>
                    <td nowrap="">
                      <span id="addFilter" style="">
                        <button @click="addFilter" type="button" id="appendSearch" class="buttonred buttonadd">
                          <span class="ui-icon-plusthick"><v-icon>mdi-plus</v-icon></span>
                        </button>
                        <span id="addFilterTxt" data-i18n="searchPanel.txt_addFilter">Add filter</span>
                      </span>
                    </td>
                  </tr>
                  <!-- <tr><td>nur Kerngutachter</td><td><input id="KNZKERN" type=checkbox value="x"></td></tr> -->
                  <tr id="label_lev5">
                    <td id="label_lev5" colspan="3">
                      <span id="label_lev5" data-i18n="searchPanel.txt_kCons">Search for core consultants
                        only</span><input style="margin-left: 5px; margin-bottom: 23px"
                        v-model="filters.coreConsultantOnly" type="checkbox" id="I_KERN" name="I_KERN" value="X" />
                    </td>
                  </tr>
                </tbody>
              </table>
              <div id="searchCriteria">
                <b>Filter:</b>
                <br />
                <div v-for="(filter, index) in additionalFields" :key="filter.text">
                  <button type="button" class="buttonred delSfilter" :searchparam="filter.searchParam"
                    @click="removeField(index)">
                    x
                  </button>
                  {{ filter.text }}
                </div>
              </div>
              <div v-if="showbtn" id="showResults" style="">
                <button @click="showtable" type="button" id="showSearchResult" class="buttonred right"
                  style="width: 300px">
                  <span class="ui-icon ui-icon-search"></span>&nbsp;{{
                    sum
                  }}
                  consultants
                </button>
              </div>
              <p></p>
            </div>
            <div id="sResult"></div>
            <div v-if="showtab" id="sNameSearchResultTable_wrapper" class="dataTables_wrapper no-footer">
              <table id="sNameSearchResultTable" class="display compact dt-head-left dataTable no-footer" role="grid"
                aria-describedby="sNameSearchResultTable_info">
                <thead>
                  <tr role="row">
                    <th width="30%" data-i18n="searchPanel.txt_resultcol_name" class="sorting_asc" tabindex="0"
                      aria-controls="sNameSearchResultTable" rowspan="1" colspan="1"
                      aria-label=": activate to sort column descending" aria-sort="ascending">
                      Name
                    </th>
                    <th width="40%" data-i18n="searchPanel.txt_resultcol_mail" class="sorting" tabindex="0"
                      aria-controls="sNameSearchResultTable" rowspan="1" colspan="1"
                      aria-label=": activate to sort column ascending">
                      E-Mail
                    </th>
                    <th width="30%" data-i18n="searchPanel.txt_resultcol_org" class="sorting" tabindex="0"
                      aria-controls="sNameSearchResultTable" rowspan="1" colspan="1"
                      aria-label=": activate to sort column ascending">
                      Reference
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(consultant, index) in consultants" :key="index" role="row">
                    <td class="sorting_1">
                      <a @click="handleRowClick(consultant)" class="datalink" :fknr="consultant.id">{{
                        consultant.surname }} {{ consultant.firstname }}</a>
                    </td>
                    <td>{{ consultant.email }}</td>
                    <td>
                      <ul>
                        <li v-for="(value, index) in JSON.parse(
                          consultant.competency_center
                        )" :key="index" class="bold">
                          {{ value || "No consultancy reference" }}
                        </li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div class="dataTables_info" id="sNameSearchResultTable_info" role="status" aria-live="polite">
                Showing {{ sum }} to {{ sum }} of {{ sum }} entries
              </div>
              <div class="dataTables_paginate paging_numbers" id="sNameSearchResultTable_paginate">
                <span><a class="paginate_button current" aria-controls="sNameSearchResultTable" data-dt-idx="0"
                    tabindex="0">1</a></span>
              </div>
            </div>
            <!-- ############### Suchergebnisse Skillsuche################  -->
            <div id="footer" style="height: 120px"></div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="showdetails" style="font-family: Arial, Helvetica, sans-serif">
      <div class="text-center pa-4">
        <v-dialog v-model="showdetails" transition="dialog-bottom-transition" scrollable width="70%">
          <v-card>
            <v-toolbar height="40" class="toolbar">
              <v-toolbar-title style="font-weight: bold; font-size: 1.03em">Detail view</v-toolbar-title>
              <v-spacer></v-spacer>
              <v-btn class="ms-2 icon-close" @click="showdetails = false" variant="text" size="35">
                <v-icon style="font-size: x-large">mdi-close</v-icon>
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
                      <p class="value">
                        {{ consultantData.firstname || "--" }}
                      </p>
                      <p class="value">{{ consultantData.surname || "--" }}</p>
                      <p class="value">
                        {{ consultantData.postcode || "--" }}
                        {{ consultantData.city }}
                      </p>
                      <p class="value">{{ consultantData.street || "--" }}</p>
                      <p class="value">{{ consultantData.country || "--" }}</p>
                      <p class="value">
                        {{ formatDate(consultantData.birthdate) || "--" }}
                      </p>
                    </v-list>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col cols="6">
                    <p class="title" style="margin-bottom: 0%">E-Mail:</p>
                    <p class="title">Tel. landline:</p>
                    <p class="title">Tel, mobile:</p>
                    <p class="title" style="margin-top: 12px;">CVs:</p>
                    <p class="title">Agreement:</p>
                  </v-col>
                  <v-col cols="6">
                    <p class="value">{{ consultantData.email || "--" }}</p>
                    <p class="value">
                      <span v-if="consultantData.tel_landline">{{ consultantData.tel_landline }}</span>
                      <a v-else class="value-cv" style="font-size: 81.25%">Tel. landline is yet to be set</a>
                    </p>

                    <p class="value">
                      <span v-if="consultantData.tel_mobile">{{ consultantData.tel_mobile }}</span>
                      <a v-else class="value-cv" style="font-size: 81.25%">Tel, mobile is yet to be set</a>
                    </p>

                    <p style="margin-bottom: 0px;" @click="
                      downloadAttachment(getFileName(consultantData.cv))
                      ">
                      <a style="
                          font-family: Arial, Helvetica, sans-serif;
                          font-size: 81.25%;
                        " class="value">{{ getFileName(consultantData.cv) || "--" }}</a>
                    </p>
                    <p v-if="consultantData.agreement" @click="
                      downloadAttachment(getFileName(consultantData.agreement))
                      ">
                      <a v-if="consultantData.agreement" style="font-size: 81.25%" class="value-cv">{{
                        getFileName(consultantData.agreement) || "--"
                      }}</a>

                    </p>
                    <p v-else>
                      <a style="font-size: 81.25%" class="value">Please upload the consultancy agreement</a>
                    </p>
                  </v-col>
                </v-row>
                <v-row>
                  <v-col>
                    <p class="title">Reference:</p>
                    <ul class="list-item" v-if="
                      JSON.parse(consultantData.competency_center)[0] ===
                      '' || consultantData.competency_center == '[]'
                    ">
                      <li><a style="font-size: 81.25%" class="value-cv">Please upload the consultancy reference</a></li>
                    </ul>
                    <ul v-else class="list-item">
                      <li style="font-size: 81.25%" v-for="(value, index) in JSON.parse(
                        consultantData.competency_center
                      )" :key="index">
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
                    <p class="value">
                      {{ formatDate(consultantData.updated_at) }}
                    </p>
                  </v-col>
                </v-row>
              </v-col>
              <v-col>
                <v-list>
                  <v-list-item>
                    <p class="title-com">Competencies:</p>
                  </v-list-item>
                  <ul class="list-item" v-if="
                    !consultantData.competency_combinations ||
                    consultantData.competency_combinations.length === 0
                  ">
                    <li>--</li>
                  </ul>
                  <ul style="font-size: 81.25%" v-else class="list-item">
                    <li v-for="(item, index) in consultantData.competency_combinations" :key="index">
                      <div>
                        {{
                          item.competence_specialization?.name ||
                          item.competence_focal_topic?.name ||
                          item.competence_professional_field?.name ||
                          item.competence_type?.name ||
                          "N/A"
                        }}
                      </div>
                    </li>
                  </ul>

                </v-list>
              </v-col>
            </v-row>
            <v-divider></v-divider>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn class="me-2 text-none custom-button" :ripple="false" variant="tonal" text="Close" height="38"
                @click="showdetails = false" />
              <v-btn class="me-2 text-none" :ripple="false" variant="tonal" style="
                  background-color: rgb(194, 0, 0);
                  color: white;
                  border-radius: 10px;
                " text="Print" height="38" @click="printConsultantInfo" />
            </v-card-actions>
          </v-card>
        </v-dialog>
      </div>
    </div>
    <div id="InfoDialoge">
      <div style="text-align: left" id="Support">
        <table>
          <tbody>
            <tr>
              <td>
                <span data-i18n="InfoDialoge.txt_Support_tech">Technical:</span>
              </td>
              <td>itsc@giz.de</td>
            </tr>
            <tr>
              <td>
                <span data-i18n="InfoDialoge.txt_Support_cont">Contentual:</span>
              </td>
              <td>ga-datenbank@giz.de</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div style="text-align: left" id="userTerms">
        <table>
          <tbody>
            <tr>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- <div role="log" aria-live="assertive" aria-relevant="additions" class="ui-helper-hidden-accessible"><div style="display: none;">German</div><div style="display: none;">English</div><div style="display: none;">German</div><div style="display: none;">German</div><div style="display: none;">German</div><div>German</div></div><ul id="ui-id-1" tabindex="0" class="ui-menu ui-widget ui-widget-content ui-autocomplete ui-front" style="display: none;"></ul><div role="status" aria-live="assertive" aria-relevant="additions" class="ui-helper-hidden-accessible"></div> -->
  </div>
</template>
<script>
export default {
  data() {
    return {
      search: "",
      showbtn: false,
      showtab: false,
      showdetails: false,
      key: "welcome_text", // Key to fetch the HTML content
      content: "",
      sum: 0,
      attachmentUrl: "",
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
      headers: [
        { title: "Name", value: "fullname", sortable: true, align: "start" },
        { title: "Email", value: "email", sortable: true, align: "start" },
        { title: "Reference", value: "competency_center" },
      ],
      consultants: [],
      consultantData: {},
      additionalFields: [],
    };
  },
  watch: {
    "filters.typeOfCompetency": function (newVal, oldVal) {
      console.log(`typeOfCompetency changed from "${oldVal}" to "${newVal}"`);
      console.log(this.competencyTypes.at(newVal - 1).text);
      this.filters.professionalField = null;
      this.filters.focalTopic = null;

      this.fetchprofessional();
      this.searchConsultants();
    },
    "filters.professionalField": function (newVal, oldVal) {
      console.log(`professionalField changed from "${oldVal}" to "${newVal}"`);
      this.filters.focalTopic = null;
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
    filters: {
      handler(newVal, oldVal) {
        // React to changes in the whole object
        console.log("Filters object changed", { oldVal, newVal });
        this.searchConsultants();
      },
      deep: true, // Needed to watch nested objects
    },
  },
  methods: {
    printConsultantInfo() {
      const printContent = `
            <div style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6;">
                <h2 style="text-align: center; margin-bottom: 20px;">Consultant Details</h2>
                <p><strong>Firstname:</strong> ${this.consultantData.firstname || "--"
        }</p>
                <p><strong>Name:</strong> ${this.consultantData.surname || "--"
        }</p>
                <p><strong>Postcode, City:</strong> ${this.consultantData.postcode || "--"
        } ${this.consultantData.city || ""}</p>
                <p><strong>Street, No.:</strong> ${this.consultantData.street || "--"
        }</p>
                <p><strong>Country:</strong> ${this.consultantData.country || "--"
        }</p>
                <p><strong>Birthdate:</strong> ${this.formatDate(this.consultantData.birthdate) || "--"
        }</p>
                <p><strong>E-Mail:</strong> ${this.consultantData.email || "--"
        }</p>
                <p><strong>Tel. landline:</strong> ${this.consultantData.tel_landline || "--"
        }</p>
                <p><strong>Tel. mobile:</strong> ${this.consultantData.tel_mobile || "--"
        }</p>
                <p><strong>CVs:</strong> ${this.getFileName(this.consultantData.cv) || "--"
        }</p>
                                <p><strong>Agreement:</strong> ${this.consultantData.agreement ? this.getFileName(this.consultantData.agreement) : "Please upload the consultancy agreement" || "--"
        }</p>
                <p><strong>Reference:</strong></p>
                <ul>
                    ${this.consultantData.competency_center &&
          JSON.parse(this.consultantData.competency_center).length >
          0
          ? JSON.parse(this.consultantData.competency_center)
            .map((item) => `<li>${item}</li>`)
            .join("")
          : "<li>Please upload the consultancy reference</li>"
        }
                </ul>
                <p><strong>Last Change:</strong> ${this.formatDate(this.consultantData.updated_at) || "--"
        }</p>
             <h3>Competencies:</h3>
<ul>
  ${this.consultantData.competency_combinations &&
          this.consultantData.competency_combinations.length > 0
          ? this.consultantData.competency_combinations
            .map(
              (item) => `
              <li>
                <div>
                  ${item.competence_specialization?.name ||
                item.competence_focal_topic?.name ||
                item.competence_professional_field?.name ||
                item.competence_type?.name ||
                "N/A"
                }
                </div>
              </li>
            `
            )
            .join("")
          : "<li>--</li>"
        }
</ul>
     </div>
        `;

      // Open a new window and print
      const newWindow = window.open("", "", "width=800,height=600");
      newWindow.document.write(printContent);
      newWindow.document.close();
      newWindow.focus();
      newWindow.print();
      newWindow.close();
    },
    removeFilter(index) {
      this.filters.splice(index, 1);
    },
    navigateToPage(page) {
      switch (page) {
        case "home":
          this.$router.push({ name: "home" });
          break;
        case "competency":
          this.$router.push({ name: "competency" });
          break;
        case "support":
          const isLoggedIn = !!localStorage.getItem("accessToken");
          console.log(isLoggedIn);

          if (isLoggedIn) {
            this.$router.push({ name: "admin" });
          } else {
            this.$router.push({ name: "support" });
          }

          break;
        default:
          console.log("Invalid page");
      }
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      const options = { day: "2-digit", month: "short", year: "numeric" };
      return date.toLocaleDateString("en-US", options);
    },
    showtable() {
      this.showbtn = false;
      this.showtab = true;
    },
    clearField(field) {
      this.filters[field] = null;
    },
    addFilter() {
      let filterText = [];
      let filterValues = {
        typeOfCompetency: null,
        professionalField: null,
        focalTopic: null,
        specialization: null,
      };
      // Add the texts based on the conditions of the filters
      if (this.filters.typeOfCompetency) {
        filterText.push(
          this.competencyTypes.find(
            (topic) => topic.value === this.filters.typeOfCompetency
          ).text
        );
        filterValues.typeOfCompetency = this.filters.typeOfCompetency;
      }
      if (this.filters.professionalField) {
        filterText.push(
          this.professionalFields.find(
            (topic) => topic.value === this.filters.professionalField
          ).text
        );
        filterValues.professionalField = this.filters.professionalField;
      }
      if (this.filters.focalTopic) {
        filterText.push(
          this.focalTopics.find(
            (topic) => topic.value === this.filters.focalTopic
          ).text
        );
        filterValues.focalTopic = this.filters.focalTopic;
      }
      if (this.filters.specialization) {
        filterText.push(
          this.specializations.find(
            (topic) => topic.value === this.filters.specialization
          ).text
        );
        filterValues.specialization = this.filters.specialization;
      }

      // Push the combined filter text and individual filter values into the array
      this.additionalFields.push({
        text: filterText.join(" | "),
        filters: filterValues,
      });

      // Reset the filters
      this.filters.professionalField = null;
      this.filters.focalTopic = null;
      this.filters.specialization = null;
      this.filters.typeOfCompetency = null;

      // Trigger the search function
      //this.searchConsultants();
      this.searchConsultantsfilter();
    },
    clearfilter() {
      // Reset the filters
      this.filters.professionalField = null;
      this.filters.focalTopic = null;
      this.filters.specialization = null;
      this.filters.typeOfCompetency = null;
      this.additionalFields = [];
      this.consultants = [];
      this.showtab = false;
      this.showbtn = false;
      this.search = "";
    },
    async searchConsultantsfilter() {
      // Collect all unique filters from additionalFields
      try {
        // Build the query string
        this.showbtn = false;
        this.showtab = false;
        const filters = this.additionalFields.map((field) => field.filters);
        // Make the GET request

        const response = await this.$axios.post(
          "/GCP/consultants/search/filters/",
          { filters }
        );

        // Handle the response
        console.log("Response:", response);
        this.consultants = response;
        this.sum = response.length;
        if (response.length == 0) {
          this.sum = response.length;
          this.loading = false;
          this.showbtn = true;
        } else {
          this.showbtn = true;
          this.$nextTick(() => {
            this.scrollToSection();
          });
        }
      } catch (error) {
        console.error("Error fetching consultants:", error);
      }
    },
    removeField(index) {
      this.additionalFields.splice(index, 1);
      this.filters.professionalField = null;
      this.filters.focalTopic = null;
      this.filters.specialization = null;
      this.filters.typeOfCompetency = null;
      if (this.additionalFields.length != 0) {
        this.searchConsultantsfilter();
      } else {
        this.showbtn = false;
        this.showtab = false;
      }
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
      if (this.filters.focalTopic) {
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
          const result = await this.$axios.get("GCP/specialization/");
          this.specializations = result.map((item) => ({
            value: item["id"],
            text: item["name"],
          }));
        } catch (error) {
          console.error("Error fetching specializations:", error);
        }
      }
    },
    async searchConsultants() {
      try {
        // Build the query string
        this.showbtn = false;
        this.showtab = false;
        const params = this.filters;
        // Make the GET request
        if (
          params.typeOfCompetency ||
          params.professionalField ||
          params.focalTopic ||
          params.specialization
        ) {
          const response = await this.$axios.get(
            "GCP/consultants/search/lvl/",
            { params }
          );

          // Handle the response
          console.log("Response:", response);
          this.consultants = response;
          this.sum = response.length;
          if (response.length == 0) {
            this.sum = response.length;
            this.loading = false;
            this.showbtn = true;
          } else {
            this.showbtn = true;
            this.$nextTick(() => {
              this.scrollToSection();
            });
          }
        } else {
          this.showbtn = false;
        }
      } catch (error) {
        console.error("Error fetching consultants:", error);
      }
    },
    async searchConsultantsbyany() {
      try {
        // Build the query string
        this.showtab = false;
        this.showbtn = false;
        const params = {
          query: this.search,
        };
        // Make the GET request
        const response = await this.$axios.get(
          "GCP/consultants/search/competency/",
          { params }
        );

        // Handle the response
        console.log("Response:", response);
        this.consultants = response;
        this.sum = response.length;
        if (response.length == 0) {
          this.sum = response.length;
          this.loading = false;
          this.showbtn = true;
        } else {
          this.showbtn = true;
          this.$nextTick(() => {
            this.scrollToSection();
          });
        }
      } catch (error) {
        console.error("Error fetching consultants:", error);
        this.sum = 0;
        this.loading = false;
        this.showbtn = true;
      }
    },
    scrollToSection() {
      const section = document.getElementById("target-section");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    },
    async handleRowClick(item) {
      console.log(item);

      this.consultantData = item;
      this.showdetails = true;
    },
    getFileName(fileUrl) {
      return fileUrl.split("/").pop();
    },
    async downloadAttachment(fileName) {
      try {
        const response = await this.$axios.get(
          `GCP/consultants/attachments/${fileName}/`,
          {
            responseType: "blob",
          }
        );
        const fileType = response["type"];
        const blob = new Blob([response], { type: fileType });
        // Create a URL for the blob
        this.attachmentUrl = URL.createObjectURL(blob);
        // Check if it's a PDF or PNG
        if (fileType === "application/pdf" || fileType === "image/png") {
          // Open in a new tab
          window.open(this.attachmentUrl, "_blank");
        } else {
          // Provide download link
          const link = document.createElement("a");
          link.href = this.attachmentUrl;
          link.download = `attachment.${fileType.split("/")[1]}`; // Use the appropriate extension
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } catch (error) {
        console.error("Error fetching attachment:", error);
      }
    },
    async fetchContent() {
      try {
        const response = await this.$axios.get(`/GCP/frontend/${this.key}/`);
        this.content = response.content;
        this.editableContent = response.content;
        this.message = "Welcome Text fetched successfully!";
      } catch (error) {
        this.message =
          error.response?.data?.error || "Failed to fetch content.";
      }
    },
  },
  mounted() {
    this.fetchContent();
    this.fetchtypes();
    this.fetchprofessional();
    this.fetchfocal();
    this.fetchspec();
  },
  computed: {
    combinedSuggestions() {
      // Combine all suggestion arrays
      return [
        ...this.competencyTypes,
        ...this.professionalFields,
        ...this.focalTopics,
        ...this.specializations,
      ];
    },
  },
};
</script>
<style scoped>
@charset "UTF-8";

/*----------------------aus screen.css übernommen ---------------------------------*/
h1 {
  font-size: 1.55em;
  font-weight: bold;
  margin: 0 0 4px 0;
  line-height: 120%;
}

h3 {
  font-size: 1.12em;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-weight: bold;
  text-rendering: optimizeLegibility;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  color: #111;
  font-size: 81.25%;
  line-height: 140%;
}

hr {
  display: block;
  height: 1px;
  border: 0;
  border-top-width: 0px;
  border-top-style: none;
  border-top-color: currentcolor;
  border-top: 1px solid #ccc;
  margin: 1em 0;
  padding: 0;
}

#wrapper {
  /*width: 992px;*/
  width: 100%;
  margin: 0px auto;
  padding: 0;
  position: relative;
}

.wrapperContent {
  padding: 0 30px;
  /*width: 992px;*/
  width: 100%;
  background: #fff;
  float: left;
  position: relative;
}

.mainFrame {
  float: left;
  width: 100%;
  /*width: 766px;*/
}

#content {
  /*width: 992px;*/
  width: 100%;
  margin: 0;
  float: left;
  position: relative;
  z-index: 0;
}

/*---------------------------------------------*/
.testAnm {
  color: blue;
}

body {
  background-color: #ffffff;
  padding: 5px;
}

body.wait *,
body.wait {
  cursor: progress !important;
}

/* folgendes macht headerfeatures in datatables kaputt, muss dort überschrieben werden */
label {
  width: 14em;
  float: left;
  font-weight: bold;
}

h2 {
  border-bottom: 1px solid #ccc;
  margin-bottom: 5px;
  font-size: 1.5em;
  color: #bdbdbd;
}

em {
  font-weight: bold;
  padding-right: 1em;
  vertical-align: top;
}

p {
  clear: both;
}

div.clear {
  clear: both;
}

td {
  padding: 5px;
}

label.valid {
  color: black;
}

input.valid {
  background-color: #ffffff;
}

textarea.valid {
  background-color: #ffffff;
}

input.error {
  background-color: #ffcccc;
}

textarea.error {
  background-color: #ffcccc;
}

select.error {
  background-color: #ffcccc;
}

input.errorForLabel {
  background-color: #ffcccc;
}

label.error {
  /*visibility:hidden;*/
  color: red;
  float: none;
  font-weight: normal;
  width: 0;
  height: 0;
}

label.errorForLabel {
  margin: 0px;
  color: red;
}

div.errmsg {
  color: red;
}

.buttonred {
  -webkit-border-radius: 6px;
  -moz-border-radius: 6px;
  border-radius: 6px;
  border: solid 0px;
  font-family: Arial;
  font-weight: bold;
  color: #ffffff;
  background: #c20000;
  padding: 0px 8px 0px 8px;
  margin-right: 5px;
  margin-bottom: 5px;
  text-decoration: none;
}

#addFilterTxt {
  font-family: Arial;
  font-weight: bold;
  color: #c20000;
  cursor: cell;
}

.buttonadd {
  cursor: cell;
}

.buttonadd:hover {
  text-decoration: none;
}

.buttonred:hover {
  background: #b20000;
  text-decoration: none;
}

.form-control {
  -webkit-border-radius: 6px;
  -moz-border-radius: 6px;
  border-radius: 6px;
  border: 1px solid #ccc;
  height: 20px;
  margin-bottom: 8px;
  padding: 2px;
  background-color: FloralWhite;
}

#skillsList {
  border-radius: 6px;
  border: 1px solid #ccc;
  height: 26px;
  margin-bottom: 8px;
  font-size: small;
  font-family: Arial, Helvetica, sans-serif;
  background-color: FloralWhite;
}

select.form-control {
  border-radius: 6px;
  border: 1px solid #ccc;
  height: 26px;
  margin-bottom: 8px;
  font-size: small;
  font-family: Arial, Helvetica, sans-serif;
}

/* Apply styles when input is focused */
input[type="text"]:focus,
input[type="text"]:focus-visible {
  border: 2px solid black;
  /* Your preferred border color */
  outline: none;
  /* Remove the default outline */
  box-shadow: none;
  /* Remove any box-shadow if applied */
}

/* Style for form-control class input */
input.form-control {
  font-size: small;
  font-family: Arial, Helvetica, sans-serif;
}

.form-control[disabled],
fieldset[disabled] .form-control {
  cursor: not-allowed;
}

.upButton {
  -webkit-border-radius: 6px;
  -moz-border-radius: 6px;
  border-radius: 6px;
  padding: 2px;
  margin-bottom: 8px;
}

.selWidth {
  width: 280px;
}

a {
  color: #c30f08;
  display: inline;
  cursor: pointer;
  font-weight: bold;
}

.panel {
  width: 90%;
  line-height: 1.7;
}

#searchNPanel {}

#searchKPanel {
  display: none;
}

#yBstartPanel {
  display: none;
}

#searchResultPanel {
  display: none;
}

#searchKResultPanel {
  display: none;
}

#editFKPanel {
  display: none;
}

#showFKPanel {
  display: none;
}

#showNFKPanel {
  display: none;
}

#yBeditPanel {
  display: none;
}

#inputPanel {
  display: none;
}

.datamenu {
  float: right;
  text-align: right;
  font-size: 1em;
  font-weight: bold;
  width: 100%;
}

.right {
  float: right;
}

.skillsTable {
  border: 1px solid #cccccc;
  -webkit-border-radius: 8px;
  -moz-border-radius: 8px;
  border-radius: 8px;
}

.searchBySkills {
  border: 1px solid #cccccc;
  -webkit-border-radius: 8px;
  -moz-border-radius: 8px;
  border-radius: 8px;
  padding: 20px;
  width: 800px;
}

.skillsTable .skillsTdHl {
  width: 120px;
}

.leftData {
  float: left;
  margin-top: 1px;
  margin-right: 10px;
  width: 350px;
  line-height: 1.7;
}

.dBlock {
  margin-top: 1px;
  margin-right: 10px;
  line-height: 1.7;
}

.rightData {
  float: left;
  margin-top: 1px;
  line-height: 1.7;
}

#InfoDialoge {
  display: none;
}

table {
  table-layout: fixed;
}

.bold {
  font-weight: bold;
}

.red {
  color: #c20000;
}

.ui-autocomplete {
  width: 300px;
  height: 200px;
  overflow-y: scroll;
  overflow-x: hidden;
}

#showResults {
  margin-top: 20px;
  width: 800px;
}

div.errmsg {
  -webkit-border-radius: 6px;
  -moz-border-radius: 6px;
  border-radius: 6px;
  display: none;
  padding: 5px;
  margin-bottom: 8px;
  background-color: #ffcccc;
  font-weight: bold;
  color: red;
}

.deactivated {
  color: #c30f08;
  background-color: #ffcccc;
  padding: 2px;
  font-weight: bold;
  display: none;
}

a.languageSelector.active {
  border-bottom: 2px solid #c30f08;
}

a.languageSelector:hover:after {
  border-bottom: 2px solid #c30f08;
  caption-side: bottom;
  content: "";
  display: inherit;
  margin-top: 0;
  position: relative;
}

/*
 * This combined file was created by the DataTables downloader builder:
 *   https://datatables.net/download
 *
 * To rebuild or modify this file with the latest versions of the included
 * software please visit:
 *   https://datatables.net/download/#dt/dt-1.10.16
 *
 * Included libraries:
 *   DataTables 1.10.16
 */

table.dataTable {
  width: 100%;
  margin: 0 auto;
  clear: both;
  border-collapse: separate;
  border-spacing: 0;
}

table.dataTable thead th,
table.dataTable tfoot th {
  font-weight: bold;
}

table.dataTable thead th,
table.dataTable thead td {
  padding: 10px 18px;
  border-bottom: 1px solid #111;
}

table.dataTable thead th:active,
table.dataTable thead td:active {
  outline: none;
}

table.dataTable tfoot th,
table.dataTable tfoot td {
  padding: 10px 18px 6px 18px;
  border-top: 1px solid #111;
}

table.dataTable thead .sorting,
table.dataTable thead .sorting_asc,
table.dataTable thead .sorting_desc,
table.dataTable thead .sorting_asc_disabled,
table.dataTable thead .sorting_desc_disabled {
  cursor: pointer;
  *cursor: hand;
  background-repeat: no-repeat;
  background-position: center right;
}

table.dataTable thead .sorting {
  background-image: url("DataTables-1.10.16/images/sort_both.png");
}

table.dataTable thead .sorting_asc {
  background-image: url("DataTables-1.10.16/images/sort_asc.png");
}

table.dataTable thead .sorting_desc {
  background-image: url("DataTables-1.10.16/images/sort_desc.png");
}

table.dataTable thead .sorting_asc_disabled {
  background-image: url("DataTables-1.10.16/images/sort_asc_disabled.png");
}

table.dataTable thead .sorting_desc_disabled {
  background-image: url("DataTables-1.10.16/images/sort_desc_disabled.png");
}

table.dataTable tbody tr {
  background-color: #ffffff;
}

table.dataTable tbody tr.selected {
  background-color: #b0bed9;
}

table.dataTable tbody th,
table.dataTable tbody td {
  padding: 8px 10px;
}

table.dataTable.row-border tbody th,
table.dataTable.row-border tbody td,
table.dataTable.display tbody th,
table.dataTable.display tbody td {
  border-top: 1px solid #ddd;
}

table.dataTable.row-border tbody tr:first-child th,
table.dataTable.row-border tbody tr:first-child td,
table.dataTable.display tbody tr:first-child th,
table.dataTable.display tbody tr:first-child td {
  border-top: none;
}

table.dataTable.cell-border tbody th,
table.dataTable.cell-border tbody td {
  border-top: 1px solid #ddd;
  border-right: 1px solid #ddd;
}

table.dataTable.cell-border tbody tr th:first-child,
table.dataTable.cell-border tbody tr td:first-child {
  border-left: 1px solid #ddd;
}

table.dataTable.cell-border tbody tr:first-child th,
table.dataTable.cell-border tbody tr:first-child td {
  border-top: none;
}

table.dataTable.stripe tbody tr.odd,
table.dataTable.display tbody tr.odd {
  background-color: #f9f9f9;
}

table.dataTable.stripe tbody tr.odd.selected,
table.dataTable.display tbody tr.odd.selected {
  background-color: #acbad4;
}

table.dataTable.hover tbody tr:hover,
table.dataTable.display tbody tr:hover {
  background-color: #f6f6f6;
}

table.dataTable.hover tbody tr:hover.selected,
table.dataTable.display tbody tr:hover.selected {
  background-color: #aab7d1;
}

table.dataTable.order-column tbody tr>.sorting_1,
table.dataTable.order-column tbody tr>.sorting_2,
table.dataTable.order-column tbody tr>.sorting_3,
table.dataTable.display tbody tr>.sorting_1,
table.dataTable.display tbody tr>.sorting_2,
table.dataTable.display tbody tr>.sorting_3 {
  background-color: #fafafa;
}

table.dataTable.order-column tbody tr.selected>.sorting_1,
table.dataTable.order-column tbody tr.selected>.sorting_2,
table.dataTable.order-column tbody tr.selected>.sorting_3,
table.dataTable.display tbody tr.selected>.sorting_1,
table.dataTable.display tbody tr.selected>.sorting_2,
table.dataTable.display tbody tr.selected>.sorting_3 {
  background-color: #acbad5;
}

table.dataTable.display tbody tr.odd>.sorting_1,
table.dataTable.order-column.stripe tbody tr.odd>.sorting_1 {
  background-color: #f1f1f1;
}

table.dataTable.display tbody tr.odd>.sorting_2,
table.dataTable.order-column.stripe tbody tr.odd>.sorting_2 {
  background-color: #f3f3f3;
}

table.dataTable.display tbody tr.odd>.sorting_3,
table.dataTable.order-column.stripe tbody tr.odd>.sorting_3 {
  background-color: whitesmoke;
}

table.dataTable.display tbody tr.odd.selected>.sorting_1,
table.dataTable.order-column.stripe tbody tr.odd.selected>.sorting_1 {
  background-color: #a6b4cd;
}

table.dataTable.display tbody tr.odd.selected>.sorting_2,
table.dataTable.order-column.stripe tbody tr.odd.selected>.sorting_2 {
  background-color: #a8b5cf;
}

table.dataTable.display tbody tr.odd.selected>.sorting_3,
table.dataTable.order-column.stripe tbody tr.odd.selected>.sorting_3 {
  background-color: #a9b7d1;
}

table.dataTable.display tbody tr.even>.sorting_1,
table.dataTable.order-column.stripe tbody tr.even>.sorting_1 {
  background-color: #fafafa;
}

table.dataTable.display tbody tr.even>.sorting_2,
table.dataTable.order-column.stripe tbody tr.even>.sorting_2 {
  background-color: #fcfcfc;
}

table.dataTable.display tbody tr.even>.sorting_3,
table.dataTable.order-column.stripe tbody tr.even>.sorting_3 {
  background-color: #fefefe;
}

table.dataTable.display tbody tr.even.selected>.sorting_1,
table.dataTable.order-column.stripe tbody tr.even.selected>.sorting_1 {
  background-color: #acbad5;
}

table.dataTable.display tbody tr.even.selected>.sorting_2,
table.dataTable.order-column.stripe tbody tr.even.selected>.sorting_2 {
  background-color: #aebcd6;
}

table.dataTable.display tbody tr.even.selected>.sorting_3,
table.dataTable.order-column.stripe tbody tr.even.selected>.sorting_3 {
  background-color: #afbdd8;
}

table.dataTable.display tbody tr:hover>.sorting_1,
table.dataTable.order-column.hover tbody tr:hover>.sorting_1 {
  background-color: #eaeaea;
}

table.dataTable.display tbody tr:hover>.sorting_2,
table.dataTable.order-column.hover tbody tr:hover>.sorting_2 {
  background-color: #ececec;
}

table.dataTable.display tbody tr:hover>.sorting_3,
table.dataTable.order-column.hover tbody tr:hover>.sorting_3 {
  background-color: #efefef;
}

table.dataTable.display tbody tr:hover.selected>.sorting_1,
table.dataTable.order-column.hover tbody tr:hover.selected>.sorting_1 {
  background-color: #a2aec7;
}

table.dataTable.display tbody tr:hover.selected>.sorting_2,
table.dataTable.order-column.hover tbody tr:hover.selected>.sorting_2 {
  background-color: #a3b0c9;
}

table.dataTable.display tbody tr:hover.selected>.sorting_3,
table.dataTable.order-column.hover tbody tr:hover.selected>.sorting_3 {
  background-color: #a5b2cb;
}

table.dataTable.no-footer {
  border-bottom: 1px solid #111;
}

table.dataTable.nowrap th,
table.dataTable.nowrap td {
  white-space: nowrap;
}

table.dataTable.compact thead th,
table.dataTable.compact thead td {
  padding: 4px 17px 4px 4px;
}

table.dataTable.compact tfoot th,
table.dataTable.compact tfoot td {
  padding: 4px;
}

table.dataTable.compact tbody th,
table.dataTable.compact tbody td {
  padding: 4px;
}

table.dataTable th.dt-left,
table.dataTable td.dt-left {
  text-align: left;
}

table.dataTable th.dt-center,
table.dataTable td.dt-center,
table.dataTable td.dataTables_empty {
  text-align: center;
}

table.dataTable th.dt-right,
table.dataTable td.dt-right {
  text-align: right;
}

table.dataTable th.dt-justify,
table.dataTable td.dt-justify {
  text-align: justify;
}

table.dataTable th.dt-nowrap,
table.dataTable td.dt-nowrap {
  white-space: nowrap;
}

table.dataTable thead th.dt-head-left,
table.dataTable thead td.dt-head-left,
table.dataTable tfoot th.dt-head-left,
table.dataTable tfoot td.dt-head-left {
  text-align: left;
}

table.dataTable thead th.dt-head-center,
table.dataTable thead td.dt-head-center,
table.dataTable tfoot th.dt-head-center,
table.dataTable tfoot td.dt-head-center {
  text-align: center;
}

table.dataTable thead th.dt-head-right,
table.dataTable thead td.dt-head-right,
table.dataTable tfoot th.dt-head-right,
table.dataTable tfoot td.dt-head-right {
  text-align: right;
}

table.dataTable thead th.dt-head-justify,
table.dataTable thead td.dt-head-justify,
table.dataTable tfoot th.dt-head-justify,
table.dataTable tfoot td.dt-head-justify {
  text-align: justify;
}

table.dataTable thead th.dt-head-nowrap,
table.dataTable thead td.dt-head-nowrap,
table.dataTable tfoot th.dt-head-nowrap,
table.dataTable tfoot td.dt-head-nowrap {
  white-space: nowrap;
}

table.dataTable tbody th.dt-body-left,
table.dataTable tbody td.dt-body-left {
  text-align: left;
}

table.dataTable tbody th.dt-body-center,
table.dataTable tbody td.dt-body-center {
  text-align: center;
}

table.dataTable tbody th.dt-body-right,
table.dataTable tbody td.dt-body-right {
  text-align: right;
}

table.dataTable tbody th.dt-body-justify,
table.dataTable tbody td.dt-body-justify {
  text-align: justify;
}

table.dataTable tbody th.dt-body-nowrap,
table.dataTable tbody td.dt-body-nowrap {
  white-space: nowrap;
}

table.dataTable,
table.dataTable th,
table.dataTable td {
  box-sizing: content-box;
}

.dataTables_wrapper {
  position: relative;
  clear: both;
  *zoom: 1;
  zoom: 1;
}

.dataTables_wrapper .dataTables_length {
  float: left;
}

.dataTables_wrapper .dataTables_filter {
  float: right;
  text-align: right;
}

.dataTables_wrapper .dataTables_filter input {
  margin-left: 0.5em;
}

.dataTables_wrapper .dataTables_info {
  clear: both;
  float: left;
  padding-top: 0.755em;
}

.dataTables_wrapper .dataTables_paginate {
  float: right;
  text-align: right;
  padding-top: 0.25em;
}

.dataTables_wrapper .dataTables_paginate .paginate_button {
  box-sizing: border-box;
  display: inline-block;
  min-width: 1.5em;
  padding: 0.5em 1em;
  margin-left: 2px;
  text-align: center;
  text-decoration: none !important;
  cursor: pointer;
  *cursor: hand;
  color: #333 !important;
  border: 1px solid transparent;
  border-radius: 2px;
}

.dataTables_wrapper .dataTables_paginate .paginate_button.current,
.dataTables_wrapper .dataTables_paginate .paginate_button.current:hover {
  color: #333 !important;
  border: 1px solid #979797;
  background-color: white;
  background: -webkit-gradient(linear,
      left top,
      left bottom,
      color-stop(0%, #fff),
      color-stop(100%, #dcdcdc));
  background: -webkit-linear-gradient(top, #fff 0%, #dcdcdc 100%);
  background: -moz-linear-gradient(top, #fff 0%, #dcdcdc 100%);
  background: -ms-linear-gradient(top, #fff 0%, #dcdcdc 100%);
  background: -o-linear-gradient(top, #fff 0%, #dcdcdc 100%);
  background: linear-gradient(to bottom, #fff 0%, #dcdcdc 100%);
}

.dataTables_wrapper .dataTables_paginate .paginate_button.disabled,
.dataTables_wrapper .dataTables_paginate .paginate_button.disabled:hover,
.dataTables_wrapper .dataTables_paginate .paginate_button.disabled:active {
  cursor: default;
  color: #666 !important;
  border: 1px solid transparent;
  background: transparent;
  box-shadow: none;
}

.dataTables_wrapper .dataTables_paginate .paginate_button:hover {
  color: white !important;
  border: 1px solid #111;
  background-color: #585858;
  background: -webkit-gradient(linear,
      left top,
      left bottom,
      color-stop(0%, #585858),
      color-stop(100%, #111));
  background: -webkit-linear-gradient(top, #585858 0%, #111 100%);
  background: -moz-linear-gradient(top, #585858 0%, #111 100%);
  background: -ms-linear-gradient(top, #585858 0%, #111 100%);
  background: -o-linear-gradient(top, #585858 0%, #111 100%);
  background: linear-gradient(to bottom, #585858 0%, #111 100%);
}

.dataTables_wrapper .dataTables_paginate .paginate_button:active {
  outline: none;
  background-color: #2b2b2b;
  background: -webkit-gradient(linear,
      left top,
      left bottom,
      color-stop(0%, #2b2b2b),
      color-stop(100%, #0c0c0c));
  background: -webkit-linear-gradient(top, #2b2b2b 0%, #0c0c0c 100%);
  background: -moz-linear-gradient(top, #2b2b2b 0%, #0c0c0c 100%);
  background: -ms-linear-gradient(top, #2b2b2b 0%, #0c0c0c 100%);
  background: -o-linear-gradient(top, #2b2b2b 0%, #0c0c0c 100%);
  background: linear-gradient(to bottom, #2b2b2b 0%, #0c0c0c 100%);
  box-shadow: inset 0 0 3px #111;
}

.dataTables_wrapper .dataTables_paginate .ellipsis {
  padding: 0 1em;
}

.dataTables_wrapper .dataTables_processing {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 40px;
  margin-left: -50%;
  margin-top: -25px;
  padding-top: 20px;
  text-align: center;
  font-size: 1.2em;
  background-color: white;
  background: -webkit-gradient(linear,
      left top,
      right top,
      color-stop(0%, rgba(255, 255, 255, 0)),
      color-stop(25%, rgba(255, 255, 255, 0.9)),
      color-stop(75%, rgba(255, 255, 255, 0.9)),
      color-stop(100%, rgba(255, 255, 255, 0)));
  background: -webkit-linear-gradient(left,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.9) 25%,
      rgba(255, 255, 255, 0.9) 75%,
      rgba(255, 255, 255, 0) 100%);
  background: -moz-linear-gradient(left,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.9) 25%,
      rgba(255, 255, 255, 0.9) 75%,
      rgba(255, 255, 255, 0) 100%);
  background: -ms-linear-gradient(left,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.9) 25%,
      rgba(255, 255, 255, 0.9) 75%,
      rgba(255, 255, 255, 0) 100%);
  background: -o-linear-gradient(left,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.9) 25%,
      rgba(255, 255, 255, 0.9) 75%,
      rgba(255, 255, 255, 0) 100%);
  background: linear-gradient(to right,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.9) 25%,
      rgba(255, 255, 255, 0.9) 75%,
      rgba(255, 255, 255, 0) 100%);
}

.dataTables_wrapper .dataTables_length,
.dataTables_wrapper .dataTables_filter,
.dataTables_wrapper .dataTables_info,
.dataTables_wrapper .dataTables_processing,
.dataTables_wrapper .dataTables_paginate {
  color: #333;
}

.dataTables_wrapper .dataTables_scroll {
  clear: both;
}

.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody {
  *margin-top: -1px;
  -webkit-overflow-scrolling: touch;
}

.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody>table>thead>tr>th,
.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody>table>thead>tr>td,
.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody>table>tbody>tr>th,
.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody>table>tbody>tr>td {
  vertical-align: middle;
}

.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody>table>thead>tr>th>div.dataTables_sizing,
.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody>table>thead>tr>td>div.dataTables_sizing,
.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody>table>tbody>tr>th>div.dataTables_sizing,
.dataTables_wrapper .dataTables_scroll div.dataTables_scrollBody>table>tbody>tr>td>div.dataTables_sizing {
  height: 0;
  overflow: hidden;
  margin: 0 !important;
  padding: 0 !important;
}

.dataTables_wrapper.no-footer .dataTables_scrollBody {
  border-bottom: 1px solid #111;
}

.dataTables_wrapper.no-footer div.dataTables_scrollHead table.dataTable,
.dataTables_wrapper.no-footer div.dataTables_scrollBody>table {
  border-bottom: none;
}

.dataTables_wrapper:after {
  visibility: hidden;
  display: block;
  content: "";
  clear: both;
  height: 0;
}

@media screen and (max-width: 767px) {

  .dataTables_wrapper .dataTables_info,
  .dataTables_wrapper .dataTables_paginate {
    float: none;
    text-align: center;
  }

  .dataTables_wrapper .dataTables_paginate {
    margin-top: 0.5em;
  }
}

@media screen and (max-width: 640px) {

  .dataTables_wrapper .dataTables_length,
  .dataTables_wrapper .dataTables_filter {
    float: none;
    text-align: center;
  }

  .dataTables_wrapper .dataTables_filter {
    margin-top: 0.5em;
  }
}

img {
  border-style: none;
  margin-bottom: 10px;
  margin-left: 5px;
}

p {
  margin-top: 0;
}

a {
  text-decoration: none;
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
  margin-top: 0px;
}

.title-com {
  font-weight: bold;
  padding: 0%;
  margin-bottom: 0px;
  margin-top: 0px;
  font-size: 81.25%;
}

.value {
  padding: 0%;
  margin-bottom: 0px;
  margin-top: 0px;
}

.toolbar {
  margin: 5px;
  border-radius: 10px;
  width: auto;
  padding: 5px;
  font-family: Arial, Helvetica, sans-serif;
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
  font-family: Arial, Helvetica, sans-serif;
  margin-bottom: 5px;
  margin-left: 20px;
  font-size: 81.25%;
}

.value {
  padding: 0%;
  font-family: Arial, Helvetica, sans-serif;
  margin-bottom: 5px;
  font-size: 81.25%;
}

.list-item {
  margin-left: 7%;
  font-family: Arial, Helvetica, sans-serif;
}

/* CSS to change the border color when the select is focused */
/* Remove the blue halo and customize the border when the select is focused */
select:focus,
select:focus-visible {
  border: 2px solid black;
  /* Your preferred border color */
  outline: none;
  /* Remove the default outline */
  box-shadow: none;
  /* Remove any box-shadow if applied */
}

#label_lev1 {
  margin-top: 10px;
  margin-left: 16px;
}

#label_lev2,
#label_lev3,
#label_lev4 {
  margin-left: 16px;
}

#label_lev5 {
  margin-left: 16px;
  margin-bottom: 10px;
}

.skillsTable {
  border: 1px solid #cccccc;
  border-radius: 8px;
  border-collapse: separate;
  /* Ensure border-radius is visible */
}

/* Style the select element */
select {
  -webkit-appearance: none;
  /* Hide default dropdown icon in Webkit browsers (Safari, Chrome) */
  -moz-appearance: none;
  /* Hide default dropdown icon in Firefox */
  appearance: none;
  /* Hide default dropdown icon in other browsers */
  border: 1px solid #cccccc;
  border-radius: 8px;
  padding-right: 30px;
  /* Add space for the custom icon */
  background: url("path/to/your/custom-icon.svg") no-repeat right center;
  /* Add your custom icon */
  background-size: 12px;
  /* Adjust the size of the custom icon */
}

/* Optional: Add a focus style */
select:focus {
  border: 2px solid black;
  outline: none;
}

.custom-button {
  background-color: white !important;
  color: #a30000 !important;
  border-radius: 10px;
  border: 1px solid rgb(194, 0, 0);
}
</style>
