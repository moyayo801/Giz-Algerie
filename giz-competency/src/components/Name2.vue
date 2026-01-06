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

            <!-- ################ Suche nach Namen ###############  -->
            <div id="searchNPanel" class="panel" style="">
              <hr width="100%" />
              <div class="datamenu">
                <span data-i18n="[html]searchPanel.txt_sName" @click="navigateToPage('home')">Search by name</span>
                |
                <a class="searchK" @click="navigateToPage('competency')">
                  <span data-i18n="[html]searchPanel.txt_sSkill">Search by competency</span>
                </a>
                |
                <a class="support" @click="navigateToPage('support')">Login</a>
              </div>
              <br />
              <h3 style="margin-top: 14.56px; margin-bottom: 14.56px" data-i18n="searchPanel.txt_termsOfUse_sTitle">
                GIZ Internal Terms of Use National Consultancy Database
              </h3>
              <div v-html="content"></div>
              <p></p>
              <h3 style="margin-top: 14.56px; margin-bottom: 14.56px" data-i18n="searchPanel.txt_sTitle">
                Search by name
              </h3>
              <span data-i18n="[html]searchPanel.txt_sName_help">Here you can search for consultants by name. Please use
                either
                first- or last name.<br />It is sufficient to enter only parts
                of a name, e.g. when entering 'ber' you get the results
                'Norbert', 'Bernd' or 'Bert'.</span>
              <p></p>
              <div class="errmsg"></div>
              <form name="searchNform" method="post">
                <div style="display: flex; gap: 10px">
                  <label style="width: 0px" for="snName"></label>
                  <input v-model="search" style="height: 25px; width: 32%" id="snName" type="text" name="snName"
                    size="50" class="form-control" />
                  <input @click="searchbyname" style="
                      -webkit-border-radius: 6px;
                      -moz-border-radius: 6px;
                      border-radius: 6px;
                      border: solid 0px;
                      font-family: Arial;
                      font-weight: bold;
                      height: 25px;
                      color: #ffffff;
                      background: #c20000;
                      margin-right: 5px;
                      margin-bottom: 5px;
                      text-decoration: none;
                    " type="button" id="searchName" class="buttonred" data-i18n="[value]searchPanel.txt_search"
                    value="search" />
                </div>
              </form>
              <div v-if="showbtn" id="showResults" style="">
                <button @click="showtable" type="button" id="showSearchResult" class="buttonred right"
                  style="width: 300px">
                  <span class="ui-icon ui-icon-search"></span>&nbsp;{{
                    sum
                  }}
                  consultants
                </button>
              </div>
              <div id="sResult"></div>
              <div v-if="showtab" id="sNameSearchResultTable_wrapper" class="dataTables_wrapper no-footer">
                <table id="sNameSearchResultTable" class="display compact dt-head-left dataTable no-footer" role="grid"
                  aria-describedby="sNameSearchResultTable_info">
                  <thead>
                    <tr role="row">
                      <th width="30%" data-i18n="searchPanel.txt_resultcol_name" class="sorting_asc text-center"
                        tabindex="0" aria-controls="sNameSearchResultTable" rowspan="1" colspan="1"
                        aria-label=": activate to sort column descending" aria-sort="ascending">
                        Name
                      </th>
                      <th width="40%" data-i18n="searchPanel.txt_resultcol_mail" class="sorting text-center"
                        tabindex="0" aria-controls="sNameSearchResultTable" rowspan="1" colspan="1"
                        aria-label=": activate to sort column ascending">
                        E-Mail
                      </th>
                      <th width="30%" data-i18n="searchPanel.txt_resultcol_org" class="sorting text-center" tabindex="0"
                        aria-controls="sNameSearchResultTable" rowspan="1" colspan="1"
                        aria-label=": activate to sort column ascending">
                        Reference
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(consultant, index) in consultants" :key="index" role="row">
                      <td style="background-color: #f1f1f1" class="sorting_1">
                        <a @click="handleRowClick(consultant)" class="datalink" :fknr="consultant.id">{{
                          consultant.surname }} {{
                            consultant.firstname
                          }}</a>
                      </td>
                      <td style="background-color: #fafafa">
                        {{ consultant.email }}
                      </td>
                      <td style="background-color: #fafafa">
                        <ul>
                          <li v-for="(value, index) in JSON.parse(consultant.competency_center)" :key="index"
                            class="bold">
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
            </div>

            <!-- ################ Suche nach Kompetenzen ###############  -->
            <div id="searchKPanel" class="panel" style="display: none">
              <hr width="100%" />
              <div class="datamenu">
                <a class="searchN"><span data-i18n="[html]searchPanel.txt_sName">Search by name</span></a>
                |
                <span data-i18n="[html]searchPanel.txt_sSkill">Search by competency</span>
                | <a class="support">Support</a>
              </div>
              <br />
              <h3 data-i18n="searchPanel.txt_termsOfUse_sTitle">
                GIZ Internal Terms of Use National Consultancy Database
              </h3>
              <span data-i18n="[html]searchPanel.txt_termsOfUse">According
                <a style="display: inline" target="_blank"
                  href="https://gizonline.sharepoint.com/:b:/r/sites/group_1260/Documents%20Unit%20Portal%20f%20r%20interne%20Kunden/00_Kommunikation%20%5BGIZ-weit%20%C3%B6ffentlich%5D/GDB/Internal%20Terms%20of%20Use_2021%20.pdf?csf=1&amp;web=1&amp;e=XkKYrj">Internal
                  Terms of Use</a>
                it is not permitted to download CVs of the technical and core
                consultants and to store them beyond the purpose described in
                accordance with the
                <a style="display: inline" target="_blank"
                  href="https://gizonline.sharepoint.com/:b:/r/sites/group_1260/Documents%20Unit%20Portal%20f%20r%20interne%20Kunden/00_Kommunikation%20%5BGIZ-weit%20%C3%B6ffentlich%5D/GDB/Data%20Protection%20Statement_2021.pdf?csf=1&amp;web=1&amp;e=Hh9lOJ">data
                  protection declaration</a>
                or to send them to recipients outside GIZ. Sending to third
                parties outside GIZ, as well as one's own use outside GIZ, is
                prohibited by the declaration of commitment under data
                protection law. This does not affect the provisions in
                <a style="display: inline" target="_blank"
                  href="https://gizonline.sharepoint.com/sites/pur/SitePages/Rules.aspx#id=253&amp;lang=en">P+R 253</a>
                that must be observed as a matter of priority.</span>
              <p></p>
              <h3 data-i18n="[html]searchPanel.txt_sSkill">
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
                <button type="button" id="clearSearch" class="buttonred">
                  <span data-i18n="searchPanel.txt_newSearch">New search</span>
                </button>
              </div>
              <div class="searchBySkills">
                <label for="skillsName"><span data-i18n="searchPanel.txt_textSearch">Search for
                    competencies</span></label>
                <input id="skillsName" type="text" name="skillsName" size="40"
                  class="form-control ui-autocomplete-input" autocomplete="off" /><input type="button" id="searchName"
                  class="buttonred" data-i18n="[value]searchPanel.txt_search" value="search" />
              </div>
              <div id="fTsearchCriteria"></div>
              <p><b data-i18n="searchPanel.txt_or">OR</b></p>
              <table class="skillsTable">
                <tbody>
                  <tr>
                    <td>
                      <div id="label_lev1" data-i18n="searchPanel.txt_labLev1">
                        Type of competency
                      </div>
                    </td>
                    <td colspan="2">
                      <select class="form-control selWidth" id="lev1" name="lev1">
                        <option selected="" disabled="" hidden="" style="text-color: #cccccc">
                          please select
                        </option>
                        <option value="999"></option>
                        <option value="01">Technical expertise</option>
                        <option value="02">GIZ-specific expertise</option>
                        <option value="03">Regional experience</option>
                        <option value="04">Language</option>
                      </select>
                      <img src="" id="resetSkillMenu1" style="display: none" />
                    </td>
                  </tr>
                  <tr id="level2">
                    <td>
                      <div id="label_lev2" data-i18n="searchPanel.txt_labLev2">
                        Professional field
                      </div>
                    </td>
                    <td colspan="2">
                      <select class="form-control selWidth" id="lev2" name="lev2" disabled="disabled"></select>
                      <img src="" id="resetSkillMenu2" style="display: none" />
                    </td>
                  </tr>
                  <tr id="level3">
                    <td>
                      <div id="label_lev3" data-i18n="searchPanel.txt_labLev3">
                        Focal topic
                      </div>
                    </td>
                    <td colspan="2">
                      <select class="form-control selWidth" id="lev3" name="lev3" disabled="disabled"></select>
                      <img src="../assets/del.gif" id="resetSkillMenu3" style="display: none" />
                    </td>
                  </tr>
                  <tr id="level4">
                    <td>
                      <div id="label_lev4" data-i18n="searchPanel.txt_labLev4">
                        Specialization
                      </div>
                    </td>
                    <td>
                      <select class="form-control selWidth" id="lev4" name="lev4" disabled="disabled"></select>
                      <img src="" id="resetSkillMenu4" style="display: none" />
                    </td>
                    <td nowrap="">
                      <span id="addFilter" style="display: none">
                        <button type="button" id="appendSearch" class="buttonred buttonadd">
                          <span class="ui-icon ui-icon-plusthick"></span>
                        </button>
                        <span id="addFilterTxt" data-i18n="searchPanel.txt_addFilter">Add filter</span>
                      </span>
                    </td>
                  </tr>
                  <!-- <tr><td>nur Kerngutachter</td><td><input id="KNZKERN" type=checkbox value="x"></td></tr> -->
                  <tr>
                    <td colspan="3">
                      <span data-i18n="searchPanel.txt_kCons">Search for core consultants only</span><input
                        type="checkbox" id="I_KERN" name="I_KERN" value="X" />
                    </td>
                  </tr>
                </tbody>
              </table>
              <div id="searchCriteria"></div>
              <div id="showResults" style="display: none">
                <button type="button" id="showSearchResult" class="buttonred right" style="width: 300px">
                  <span class="ui-icon ui-icon-search"></span>
                </button>
              </div>
              <p></p>
            </div>

            <!-- ############### Suchergebnisse Skillsuche################  -->
            <div id="searchKResultPanel" class="panel" width="100%" style="display: none">
              <hr />
              <div class="datamenu" width="100%">
                <a class="backToSearch"><span data-i18n="searchPanel.txt_backSearch">back to search</span></a>
                &gt;&gt; <span id="resSize"></span>
                <span data-i18n="searchPanel.txt_cMatches">consultants</span> |
                <a class="support">Support</a>
              </div>
              <h3 data-i18n="searchPanel.txt_results">Searchresults</h3>
              <div id="sKSearchResultTable_wrapper" class="dataTables_wrapper no-footer">
                <table id="sKSearchResultTable" class="display compact dt-head-left dataTable no-footer" role="grid"
                  aria-describedby="sKSearchResultTable_info">
                  <thead>
                    <tr role="row">
                      <th width="30%" data-i18n="searchPanel.txt_resultcol_name" class="sorting_asc" tabindex="0"
                        aria-controls="sKSearchResultTable" rowspan="1" colspan="1" aria-sort="ascending"
                        aria-label=": activate to sort column descending">
                        Name
                      </th>
                      <th width="40%" data-i18n="searchPanel.txt_resultcol_mail" class="sorting" tabindex="0"
                        aria-controls="sKSearchResultTable" rowspan="1" colspan="1"
                        aria-label=": activate to sort column ascending">
                        E-Mail
                      </th>
                      <th width="30%" data-i18n="searchPanel.txt_resultcol_org" class="sorting" tabindex="0"
                        aria-controls="sKSearchResultTable" rowspan="1" colspan="1"
                        aria-label=": activate to sort column ascending">
                        Reference
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="odd">
                      <td valign="top" colspan="3" class="dataTables_empty">
                        keine Suchergebnisse
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div class="dataTables_info" id="sKSearchResultTable_info" role="status" aria-live="polite">
                  keine Einträge
                </div>
                <div class="dataTables_paginate paging_numbers" id="sKSearchResultTable_paginate">
                  <span></span>
                </div>
              </div>
            </div>

            <!-- #############Detail aus Skillsuche##################  -->
            <div id="showFKPanel" class="panel" style="display: none">
              <h1>Gutachter*innendatenbank</h1>
              <hr />
              <div class="datamenu">
                <a class="backToSearch">Zurück zur Suche</a> &gt;&gt;
                <a class="backToResList">Suchergebnisse</a> &gt;&gt;
                <span> Detailansicht</span>| <a class="support">Support</a>
              </div>
              <h3>Gutachter*in anzeigen</h3>
              <div class="testAnm">
                Hier werden Stammdaten und Kompetenzen eines Gutachters
                angezeigt.<br />
                CVs können eingesehen/heruntergeladen werden<br />
              </div>
              <p></p>
              <div id="sSResult"></div>
            </div>

            <!-- ###############Detail aus Namensuche################  -->
            <div id="showNFKPanel" class="panel" style="display: none">
              <h1>Gutachter*innendatenbank</h1>
              <hr />
              <div class="datamenu">
                <a class="backToSearch">Zurück zur Suche</a> &gt;&gt;
                <span> Detailansicht</span>| <a class="support">Support</a>
              </div>
              <h3>Gutachter*in anzeigen</h3>
              <div class="testAnm">
                Hier werden Stammdaten und Kompetenzen eines Gutachters
                angezeigt.<br />
                CVs können eingesehen/heruntergeladen werden<br />
              </div>
              <p></p>
              <div id="sSResult"></div>
            </div>
          </div>
          <!--  ########################## GutachterDB-Panel Ende ##################################################################### -->
        </div>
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
    <!-- Details dialog -->
    <div v-if="showdetails">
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
                    <p class="title">E-Mail:</p>
                    <p class="title">Tel. landline:</p>
                    <p class="title">Tel, mobile:</p>
                    <p class="title" style="margin-top: 5px;">CVs:</p>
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
                      <a style="font-size: 81.25%" class="value-cv">{{
                        getFileName(consultantData.cv) || "--"
                      }}</a>
                    </p>
                    <p v-if="consultantData.agreement" @click="
                      downloadAttachment(getFileName(consultantData.agreement))
                      ">
                      <a v-if="consultantData.agreement" style="font-size: 81.25%" class="value-cv">{{
                        getFileName(consultantData.agreement) || "--"
                      }}</a>

                    </p>
                    <p v-else>
                      <a style="font-size: 81.25%" class="value-cv">Please upload the consultancy agreement</a>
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
              <v-btn class="text-none custom-button" :ripple="false" variant="tonal" text="Close" height="38"
                @click="showdetails = false" />
              <v-btn class="text-none buttonred" :ripple="false" variant="tonal" style="
                  background-color: rgb(194, 0, 0);
                  color: white;
                  border-radius: 10px;
                " text="Print" height="38" @click="printConsultantInfo" />
            </v-card-actions>
          </v-card>
        </v-dialog>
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
      loading: false,
      key: "welcome_text", // Key to fetch the HTML content
      content: "",
      showbtn: false,
      showtab: false,
      showdetails: false,
      sum: 0,
      attachmentUrl: "",
      consultants: [],
      headers: [
        { title: "Name", value: "fullname", sortable: true, align: "center" },
        { title: "Email", value: "email", sortable: true, align: "center" },
        {
          title: "Reference",
          value: "competency_center",
          align: "center",
        },
      ],
      consultantData: {},
      message: "",
    };
  },
  watch: {
    search(newQuery) {
      this.showtab = false;
      if (newQuery.trim() !== "") {
        this.showtab = false;
        this.loading = true;
      } else {
        this.consultants = []; // Clear results if query is empty
        this.showbtn = false;
      }
    },
  },
  mounted() {
    this.fetchContent();
  },
  methods: {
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
    handleSearch() {
      if (this.search.trim() === "") {
        alert("Please enter a search term.");
        return;
      }
      console.log(`Searching for: ${this.search}`);
      // Add your search functionality here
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
    async searchbyname() {
      try {
        // Build the query string
        const params = {
          name: this.search,
        };
        // Make the GET request
        const response = await this.$axios.get("GCP/consultants/search/name/", {
          params,
        });

        // Handle the response
        this.consultants = response;

        this.sum = response.length;
        this.loading = false;
        if (response.length == 0) {
          this.sum = response.length;
          this.loading = false;
          this.showbtn = true;
        } else {
          this.showbtn = true;
        }
      } catch (error) {
        this.sum = 0;
        this.loading = false;
        this.showbtn = true;
        if (error.response && error.response.status === 404) {
          this.consultants = []; // No data found
          this.sum = 0;
          this.loading = false;
          this.showbtn = true;
          this.message = "no data available";
        }
      } finally {
        this.loading = false;
      }
    },
    handleRowClick(item) {
      this.consultantData = item;
      this.showdetails = true;
    },
    getFileName(fileUrl) {
      return fileUrl.split("/").pop();
    },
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
};
</script>
<style scoped>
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
  font-size: 100%;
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
  padding: 2px;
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
  padding: 2px 8px 6px 8px;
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

select.form-control {
  border-radius: 6px;
  border: 1px solid #ccc;
  height: 26px;
  margin-bottom: 8px;
  padding: 4px;
  font-size: small;
  font-family: Arial, Helvetica, sans-serif;
}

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
  padding: 20px;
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

form {
  display: block;
  margin-top: 0em;
  unicode-bidi: isolate;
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

/*! jQuery UI - v1.12.1 - 2018-02-01
* http://jqueryui.com
* Includes: draggable.css, core.css, resizable.css, sortable.css, button.css, controlgroup.css, checkboxradio.css, dialog.css, tabs.css, tooltip.css, theme.css
* To view and modify this theme, visit http://jqueryui.com/themeroller/?scope=&folderName=custom-theme&bgImgOpacityError=&bgImgOpacityHighlight=&bgImgOpacityActive=&bgImgOpacityHover=&bgImgOpacityDefault=&bgImgOpacityContent=&bgImgOpacityHeader=&cornerRadiusShadow=8px&offsetLeftShadow=0px&offsetTopShadow=5px&thicknessShadow=10px&opacityShadow=30&bgImgOpacityShadow=0&bgTextureShadow=flat&bgColorShadow=%23666666&opacityOverlay=30&bgImgOpacityOverlay=0&bgTextureOverlay=flat&bgColorOverlay=%23999999&iconColorError=%23cc0000&fcError=%235f3f3f&borderColorError=%23f1a899&bgTextureError=flat&bgColorError=%23fddfdf&iconColorHighlight=%23777620&fcHighlight=%23777620&borderColorHighlight=%23dad55e&bgTextureHighlight=flat&bgColorHighlight=%23fffa90&iconColorActive=%23000000&fcActive=%23444444&borderColorActive=%23cccccc&bgTextureActive=flat&bgColorActive=%23ffffff&iconColorHover=%23ffffff&fcHover=%23ffffff&borderColorHover=%23cccccc&bgTextureHover=flat&bgColorHover=%23b20000&iconColorDefault=%23ffffff&fcDefault=%23ffffff&borderColorDefault=%23c5c5c5&bgTextureDefault=flat&bgColorDefault=%23c20000&iconColorContent=%23ffffff&fcContent=%23333333&borderColorContent=%23dddddd&bgTextureContent=flat&bgColorContent=%23ffffff&iconColorHeader=%23ffffff&fcHeader=%23333333&borderColorHeader=%23ffffff&bgTextureHeader=flat&bgColorHeader=%23ffffff&cornerRadius=5px&fwDefault=bold&fsDefault=1em&ffDefault=Arial%2CHelvetica%2Csans-serif
* Copyright jQuery Foundation and other contributors; Licensed MIT */

.ui-draggable-handle {
  -ms-touch-action: none;
  touch-action: none;
}

/* Layout helpers
----------------------------------*/
.ui-helper-hidden {
  display: none;
}

.ui-helper-hidden-accessible {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
}

.ui-helper-reset {
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  line-height: 1.3;
  text-decoration: none;
  font-size: 100%;
  list-style: none;
}

.ui-helper-clearfix:before,
.ui-helper-clearfix:after {
  content: "";
  display: table;
  border-collapse: collapse;
}

.ui-helper-clearfix:after {
  clear: both;
}

.ui-helper-zfix {
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  position: absolute;
  opacity: 0;
  filter: Alpha(Opacity=0);
  /* support: IE8 */
}

.ui-front {
  z-index: 100;
}

/* Interaction Cues
----------------------------------*/
.ui-state-disabled {
  cursor: default !important;
  pointer-events: none;
}

/* Icons
----------------------------------*/
.ui-icon {
  display: inline-block;
  vertical-align: middle;
  margin-top: -0.25em;
  position: relative;
  text-indent: -99999px;
  overflow: hidden;
  background-repeat: no-repeat;
}

.ui-widget-icon-block {
  left: 50%;
  margin-left: -8px;
  display: block;
}

/* Misc visuals
----------------------------------*/

/* Overlays */
.ui-widget-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.ui-resizable {
  position: relative;
}

.ui-resizable-handle {
  position: absolute;
  font-size: 0.1px;
  display: block;
  -ms-touch-action: none;
  touch-action: none;
}

.ui-resizable-disabled .ui-resizable-handle,
.ui-resizable-autohide .ui-resizable-handle {
  display: none;
}

.ui-resizable-n {
  cursor: n-resize;
  height: 7px;
  width: 100%;
  top: -5px;
  left: 0;
}

.ui-resizable-s {
  cursor: s-resize;
  height: 7px;
  width: 100%;
  bottom: -5px;
  left: 0;
}

.ui-resizable-e {
  cursor: e-resize;
  width: 7px;
  right: -5px;
  top: 0;
  height: 100%;
}

.ui-resizable-w {
  cursor: w-resize;
  width: 7px;
  left: -5px;
  top: 0;
  height: 100%;
}

.ui-resizable-se {
  cursor: se-resize;
  width: 12px;
  height: 12px;
  right: 1px;
  bottom: 1px;
}

.ui-resizable-sw {
  cursor: sw-resize;
  width: 9px;
  height: 9px;
  left: -5px;
  bottom: -5px;
}

.ui-resizable-nw {
  cursor: nw-resize;
  width: 9px;
  height: 9px;
  left: -5px;
  top: -5px;
}

.ui-resizable-ne {
  cursor: ne-resize;
  width: 9px;
  height: 9px;
  right: -5px;
  top: -5px;
}

.ui-sortable-handle {
  -ms-touch-action: none;
  touch-action: none;
}

.ui-button {
  padding: 0.4em 1em;
  display: inline-block;
  position: relative;
  line-height: normal;
  margin-right: 0.1em;
  cursor: pointer;
  vertical-align: middle;
  text-align: center;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;

  /* Support: IE <= 11 */
  overflow: visible;
}

.ui-button,
.ui-button:link,
.ui-button:visited,
.ui-button:hover,
.ui-button:active {
  text-decoration: none;
}

/* to make room for the icon, a width needs to be set here */
.ui-button-icon-only {
  width: 2em;
  box-sizing: border-box;
  text-indent: -9999px;
  white-space: nowrap;
}

/* no icon support for input elements */
input.ui-button.ui-button-icon-only {
  text-indent: 0;
}

/* button icon element(s) */
.ui-button-icon-only .ui-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -8px;
  margin-left: -8px;
}

.ui-button.ui-icon-notext .ui-icon {
  padding: 0;
  width: 2.1em;
  height: 2.1em;
  text-indent: -9999px;
  white-space: nowrap;
}

input.ui-button.ui-icon-notext .ui-icon {
  width: auto;
  height: auto;
  text-indent: 0;
  white-space: normal;
  padding: 0.4em 1em;
}

/* workarounds */
/* Support: Firefox 5 - 40 */
input.ui-button::-moz-focus-inner,
button.ui-button::-moz-focus-inner {
  border: 0;
  padding: 0;
}

.ui-controlgroup {
  vertical-align: middle;
  display: inline-block;
}

.ui-controlgroup>.ui-controlgroup-item {
  float: left;
  margin-left: 0;
  margin-right: 0;
}

.ui-controlgroup>.ui-controlgroup-item:focus,
.ui-controlgroup>.ui-controlgroup-item.ui-visual-focus {
  z-index: 9999;
}

.ui-controlgroup-vertical>.ui-controlgroup-item {
  display: block;
  float: none;
  width: 100%;
  margin-top: 0;
  margin-bottom: 0;
  text-align: left;
}

.ui-controlgroup-vertical .ui-controlgroup-item {
  box-sizing: border-box;
}

.ui-controlgroup .ui-controlgroup-label {
  padding: 0.4em 1em;
}

.ui-controlgroup .ui-controlgroup-label span {
  font-size: 80%;
}

.ui-controlgroup-horizontal .ui-controlgroup-label+.ui-controlgroup-item {
  border-left: none;
}

.ui-controlgroup-vertical .ui-controlgroup-label+.ui-controlgroup-item {
  border-top: none;
}

.ui-controlgroup-horizontal .ui-controlgroup-label.ui-widget-content {
  border-right: none;
}

.ui-controlgroup-vertical .ui-controlgroup-label.ui-widget-content {
  border-bottom: none;
}

/* Spinner specific style fixes */
.ui-controlgroup-vertical .ui-spinner-input {
  /* Support: IE8 only, Android < 4.4 only */
  width: 75%;
  width: calc(100% - 2.4em);
}

.ui-controlgroup-vertical .ui-spinner .ui-spinner-up {
  border-top-style: solid;
}

.ui-checkboxradio-label .ui-icon-background {
  box-shadow: inset 1px 1px 1px #ccc;
  border-radius: 0.12em;
  border: none;
}

.ui-checkboxradio-radio-label .ui-icon-background {
  width: 16px;
  height: 16px;
  border-radius: 1em;
  overflow: visible;
  border: none;
}

.ui-checkboxradio-radio-label.ui-checkboxradio-checked .ui-icon,
.ui-checkboxradio-radio-label.ui-checkboxradio-checked:hover .ui-icon {
  background-image: none;
  width: 8px;
  height: 8px;
  border-width: 4px;
  border-style: solid;
}

.ui-checkboxradio-disabled {
  pointer-events: none;
}

.ui-dialog {
  position: absolute;
  top: 0;
  left: 0;
  padding: 0.2em;
  outline: 0;
}

.ui-dialog .ui-dialog-titlebar {
  padding: 0.4em 1em;
  position: relative;
}

.ui-dialog .ui-dialog-title {
  float: left;
  margin: 0.1em 0;
  white-space: nowrap;
  width: 90%;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-dialog .ui-dialog-titlebar-close {
  position: absolute;
  right: 0.3em;
  top: 50%;
  width: 20px;
  margin: -10px 0 0 0;
  padding: 1px;
  height: 20px;
}

.ui-dialog .ui-dialog-content {
  position: relative;
  border: 0;
  padding: 0.5em 1em;
  background: none;
  overflow: auto;
}

.ui-dialog .ui-dialog-buttonpane {
  text-align: left;
  border-width: 1px 0 0 0;
  background-image: none;
  margin-top: 0.5em;
  padding: 0.3em 1em 0.5em 0.4em;
}

.ui-dialog .ui-dialog-buttonpane .ui-dialog-buttonset {
  float: right;
}

.ui-dialog .ui-dialog-buttonpane button {
  margin: 0.5em 0.4em 0.5em 0;
  cursor: pointer;
}

.ui-dialog .ui-resizable-n {
  height: 2px;
  top: 0;
}

.ui-dialog .ui-resizable-e {
  width: 2px;
  right: 0;
}

.ui-dialog .ui-resizable-s {
  height: 2px;
  bottom: 0;
}

.ui-dialog .ui-resizable-w {
  width: 2px;
  left: 0;
}

.ui-dialog .ui-resizable-se,
.ui-dialog .ui-resizable-sw,
.ui-dialog .ui-resizable-ne,
.ui-dialog .ui-resizable-nw {
  width: 7px;
  height: 7px;
}

.ui-dialog .ui-resizable-se {
  right: 0;
  bottom: 0;
}

.ui-dialog .ui-resizable-sw {
  left: 0;
  bottom: 0;
}

.ui-dialog .ui-resizable-ne {
  right: 0;
  top: 0;
}

.ui-dialog .ui-resizable-nw {
  left: 0;
  top: 0;
}

.ui-draggable .ui-dialog-titlebar {
  cursor: move;
}

.ui-tabs {
  position: relative;
  /* position: relative prevents IE scroll bug (element with position: relative inside container with overflow: auto appear as "fixed") */
  padding: 0.2em;
}

.ui-tabs .ui-tabs-nav {
  margin: 0;
  padding: 0.2em 0.2em 0;
}

.ui-tabs .ui-tabs-nav li {
  list-style: none;
  float: left;
  position: relative;
  top: 0;
  margin: 1px 0.2em 0 0;
  border-bottom-width: 0;
  padding: 0;
  white-space: nowrap;
}

.ui-tabs .ui-tabs-nav .ui-tabs-anchor {
  float: left;
  padding: 0.5em 1em;
  text-decoration: none;
}

.ui-tabs .ui-tabs-nav li.ui-tabs-active {
  margin-bottom: -1px;
  padding-bottom: 1px;
}

.ui-tabs .ui-tabs-nav li.ui-tabs-active .ui-tabs-anchor,
.ui-tabs .ui-tabs-nav li.ui-state-disabled .ui-tabs-anchor,
.ui-tabs .ui-tabs-nav li.ui-tabs-loading .ui-tabs-anchor {
  cursor: text;
}

.ui-tabs-collapsible .ui-tabs-nav li.ui-tabs-active .ui-tabs-anchor {
  cursor: pointer;
}

.ui-tabs .ui-tabs-panel {
  display: block;
  border-width: 0;
  padding: 1em 1.4em;
  background: none;
}

.ui-tooltip {
  padding: 8px;
  position: absolute;
  z-index: 9999;
  max-width: 300px;
}

body .ui-tooltip {
  border-width: 2px;
}

/* Component containers
----------------------------------*/
.ui-widget {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1em;
}

.ui-widget .ui-widget {
  font-size: 1em;
}

.ui-widget input,
.ui-widget select,
.ui-widget textarea,
.ui-widget button {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1em;
}

.ui-widget.ui-widget-content {
  border: 1px solid #c5c5c5;
}

.ui-widget-content {
  border: 1px solid #dddddd;
  background: #ffffff;
  color: #333333;
}

/* loffe: folgendes wurde auskommentiert, Links sollen rot bleiben
.ui-widget-content a {
	color: #333333;
}
*/
.ui-widget-header {
  border: 1px solid #ffffff;
  background: #ffffff;
  color: #333333;
  font-weight: bold;
}

.ui-widget-header a {
  color: #333333;
}

/* Interaction states
----------------------------------*/
.ui-state-default,
.ui-widget-content .ui-state-default,
.ui-widget-header .ui-state-default,
.ui-button,

/* We use html here because we need a greater specificity to make sure disabled
works properly when clicked or hovered */
html .ui-button.ui-state-disabled:hover,
html .ui-button.ui-state-disabled:active {
  border: 1px solid #c5c5c5;
  background: #c20000;
  font-weight: bold;
  color: #ffffff;
}

.ui-state-default a,
.ui-state-default a:link,
.ui-state-default a:visited,
a.ui-button,
a:link.ui-button,
a:visited.ui-button,
.ui-button {
  color: #ffffff;
  text-decoration: none;
}

.ui-state-hover,
.ui-widget-content .ui-state-hover,
.ui-widget-header .ui-state-hover,
.ui-state-focus,
.ui-widget-content .ui-state-focus,
.ui-widget-header .ui-state-focus,
.ui-button:hover,
.ui-button:focus {
  border: 1px solid #cccccc;
  background: #a20000;
  font-weight: bold;
  color: #ffffff;
}

.ui-state-hover a,
.ui-state-hover a:hover,
.ui-state-hover a:link,
.ui-state-hover a:visited,
.ui-state-focus a,
.ui-state-focus a:hover,
.ui-state-focus a:link,
.ui-state-focus a:visited,
a.ui-button:hover,
a.ui-button:focus {
  color: #ffffff;
  text-decoration: none;
}

.ui-visual-focus {
  box-shadow: 0 0 3px 1px rgb(94, 158, 214);
}

.ui-state-active,
.ui-widget-content .ui-state-active,
.ui-widget-header .ui-state-active,
a.ui-button:active,
.ui-button:active,
.ui-button.ui-state-active:hover {
  border: 1px solid #cccccc;
  background: #ffffff;
  font-weight: bold;
  color: #444444;
}

.ui-icon-background,
.ui-state-active .ui-icon-background {
  border: #cccccc;
  background-color: #444444;
}

.ui-state-active a,
.ui-state-active a:link,
.ui-state-active a:visited {
  color: #444444;
  text-decoration: none;
}

/* Interaction Cues
----------------------------------*/
.ui-state-highlight,
.ui-widget-content .ui-state-highlight,
.ui-widget-header .ui-state-highlight {
  border: 1px solid #dad55e;
  background: #fffa90;
  color: #777620;
}

.ui-state-checked {
  border: 1px solid #dad55e;
  background: #fffa90;
}

.ui-state-highlight a,
.ui-widget-content .ui-state-highlight a,
.ui-widget-header .ui-state-highlight a {
  color: #777620;
}

.ui-state-error,
.ui-widget-content .ui-state-error,
.ui-widget-header .ui-state-error {
  border: 1px solid #f1a899;
  background: #fddfdf;
  color: #5f3f3f;
}

.ui-state-error a,
.ui-widget-content .ui-state-error a,
.ui-widget-header .ui-state-error a {
  color: #5f3f3f;
}

.ui-state-error-text,
.ui-widget-content .ui-state-error-text,
.ui-widget-header .ui-state-error-text {
  color: #5f3f3f;
}

.ui-priority-primary,
.ui-widget-content .ui-priority-primary,
.ui-widget-header .ui-priority-primary {
  font-weight: bold;
}

.ui-priority-secondary,
.ui-widget-content .ui-priority-secondary,
.ui-widget-header .ui-priority-secondary {
  opacity: 0.7;
  filter: Alpha(Opacity=70);
  /* support: IE8 */
  font-weight: normal;
}

.ui-state-disabled,
.ui-widget-content .ui-state-disabled,
.ui-widget-header .ui-state-disabled {
  opacity: 0.35;
  filter: Alpha(Opacity=35);
  /* support: IE8 */
  background-image: none;
}

.ui-state-disabled .ui-icon {
  filter: Alpha(Opacity=35);
  /* support: IE8 - See #6059 */
}

/* Icons
----------------------------------*/

/* states and images */
.ui-icon {
  width: 16px;
  height: 16px;
}

.ui-icon,
.ui-widget-content .ui-icon {
  background-image: url("images/ui-icons_ffffff_256x240.png");
}

.ui-widget-header .ui-icon {
  background-image: url("images/ui-icons_ffffff_256x240.png");
}

.ui-state-hover .ui-icon,
.ui-state-focus .ui-icon,
.ui-button:hover .ui-icon,
.ui-button:focus .ui-icon {
  background-image: url("images/ui-icons_ffffff_256x240.png");
}

.ui-state-active .ui-icon,
.ui-button:active .ui-icon {
  background-image: url("images/ui-icons_000000_256x240.png");
}

.ui-state-highlight .ui-icon,
.ui-button .ui-state-highlight.ui-icon {
  background-image: url("images/ui-icons_777620_256x240.png");
}

.ui-state-error .ui-icon,
.ui-state-error-text .ui-icon {
  background-image: url("images/ui-icons_cc0000_256x240.png");
}

.ui-button .ui-icon {
  background-image: url("images/ui-icons_ffffff_256x240.png");
}

/* positioning */
.ui-icon-blank {
  background-position: 16px 16px;
}

.ui-icon-caret-1-n {
  background-position: 0 0;
}

.ui-icon-caret-1-ne {
  background-position: -16px 0;
}

.ui-icon-caret-1-e {
  background-position: -32px 0;
}

.ui-icon-caret-1-se {
  background-position: -48px 0;
}

.ui-icon-caret-1-s {
  background-position: -65px 0;
}

.ui-icon-caret-1-sw {
  background-position: -80px 0;
}

.ui-icon-caret-1-w {
  background-position: -96px 0;
}

.ui-icon-caret-1-nw {
  background-position: -112px 0;
}

.ui-icon-caret-2-n-s {
  background-position: -128px 0;
}

.ui-icon-caret-2-e-w {
  background-position: -144px 0;
}

.ui-icon-triangle-1-n {
  background-position: 0 -16px;
}

.ui-icon-triangle-1-ne {
  background-position: -16px -16px;
}

.ui-icon-triangle-1-e {
  background-position: -32px -16px;
}

.ui-icon-triangle-1-se {
  background-position: -48px -16px;
}

.ui-icon-triangle-1-s {
  background-position: -65px -16px;
}

.ui-icon-triangle-1-sw {
  background-position: -80px -16px;
}

.ui-icon-triangle-1-w {
  background-position: -96px -16px;
}

.ui-icon-triangle-1-nw {
  background-position: -112px -16px;
}

.ui-icon-triangle-2-n-s {
  background-position: -128px -16px;
}

.ui-icon-triangle-2-e-w {
  background-position: -144px -16px;
}

.ui-icon-arrow-1-n {
  background-position: 0 -32px;
}

.ui-icon-arrow-1-ne {
  background-position: -16px -32px;
}

.ui-icon-arrow-1-e {
  background-position: -32px -32px;
}

.ui-icon-arrow-1-se {
  background-position: -48px -32px;
}

.ui-icon-arrow-1-s {
  background-position: -65px -32px;
}

.ui-icon-arrow-1-sw {
  background-position: -80px -32px;
}

.ui-icon-arrow-1-w {
  background-position: -96px -32px;
}

.ui-icon-arrow-1-nw {
  background-position: -112px -32px;
}

.ui-icon-arrow-2-n-s {
  background-position: -128px -32px;
}

.ui-icon-arrow-2-ne-sw {
  background-position: -144px -32px;
}

.ui-icon-arrow-2-e-w {
  background-position: -160px -32px;
}

.ui-icon-arrow-2-se-nw {
  background-position: -176px -32px;
}

.ui-icon-arrowstop-1-n {
  background-position: -192px -32px;
}

.ui-icon-arrowstop-1-e {
  background-position: -208px -32px;
}

.ui-icon-arrowstop-1-s {
  background-position: -224px -32px;
}

.ui-icon-arrowstop-1-w {
  background-position: -240px -32px;
}

.ui-icon-arrowthick-1-n {
  background-position: 1px -48px;
}

.ui-icon-arrowthick-1-ne {
  background-position: -16px -48px;
}

.ui-icon-arrowthick-1-e {
  background-position: -32px -48px;
}

.ui-icon-arrowthick-1-se {
  background-position: -48px -48px;
}

.ui-icon-arrowthick-1-s {
  background-position: -64px -48px;
}

.ui-icon-arrowthick-1-sw {
  background-position: -80px -48px;
}

.ui-icon-arrowthick-1-w {
  background-position: -96px -48px;
}

.ui-icon-arrowthick-1-nw {
  background-position: -112px -48px;
}

.ui-icon-arrowthick-2-n-s {
  background-position: -128px -48px;
}

.ui-icon-arrowthick-2-ne-sw {
  background-position: -144px -48px;
}

.ui-icon-arrowthick-2-e-w {
  background-position: -160px -48px;
}

.ui-icon-arrowthick-2-se-nw {
  background-position: -176px -48px;
}

.ui-icon-arrowthickstop-1-n {
  background-position: -192px -48px;
}

.ui-icon-arrowthickstop-1-e {
  background-position: -208px -48px;
}

.ui-icon-arrowthickstop-1-s {
  background-position: -224px -48px;
}

.ui-icon-arrowthickstop-1-w {
  background-position: -240px -48px;
}

.ui-icon-arrowreturnthick-1-w {
  background-position: 0 -64px;
}

.ui-icon-arrowreturnthick-1-n {
  background-position: -16px -64px;
}

.ui-icon-arrowreturnthick-1-e {
  background-position: -32px -64px;
}

.ui-icon-arrowreturnthick-1-s {
  background-position: -48px -64px;
}

.ui-icon-arrowreturn-1-w {
  background-position: -64px -64px;
}

.ui-icon-arrowreturn-1-n {
  background-position: -80px -64px;
}

.ui-icon-arrowreturn-1-e {
  background-position: -96px -64px;
}

.ui-icon-arrowreturn-1-s {
  background-position: -112px -64px;
}

.ui-icon-arrowrefresh-1-w {
  background-position: -128px -64px;
}

.ui-icon-arrowrefresh-1-n {
  background-position: -144px -64px;
}

.ui-icon-arrowrefresh-1-e {
  background-position: -160px -64px;
}

.ui-icon-arrowrefresh-1-s {
  background-position: -176px -64px;
}

.ui-icon-arrow-4 {
  background-position: 0 -80px;
}

.ui-icon-arrow-4-diag {
  background-position: -16px -80px;
}

.ui-icon-extlink {
  background-position: -32px -80px;
}

.ui-icon-newwin {
  background-position: -48px -80px;
}

.ui-icon-refresh {
  background-position: -64px -80px;
}

.ui-icon-shuffle {
  background-position: -80px -80px;
}

.ui-icon-transfer-e-w {
  background-position: -96px -80px;
}

.ui-icon-transferthick-e-w {
  background-position: -112px -80px;
}

.ui-icon-folder-collapsed {
  background-position: 0 -96px;
}

.ui-icon-folder-open {
  background-position: -16px -96px;
}

.ui-icon-document {
  background-position: -32px -96px;
}

.ui-icon-document-b {
  background-position: -48px -96px;
}

.ui-icon-note {
  background-position: -64px -96px;
}

.ui-icon-mail-closed {
  background-position: -80px -96px;
}

.ui-icon-mail-open {
  background-position: -96px -96px;
}

.ui-icon-suitcase {
  background-position: -112px -96px;
}

.ui-icon-comment {
  background-position: -128px -96px;
}

.ui-icon-person {
  background-position: -144px -96px;
}

.ui-icon-print {
  background-position: -160px -96px;
}

.ui-icon-trash {
  background-position: -176px -96px;
}

.ui-icon-locked {
  background-position: -192px -96px;
}

.ui-icon-unlocked {
  background-position: -208px -96px;
}

.ui-icon-bookmark {
  background-position: -224px -96px;
}

.ui-icon-tag {
  background-position: -240px -96px;
}

.ui-icon-home {
  background-position: 0 -112px;
}

.ui-icon-flag {
  background-position: -16px -112px;
}

.ui-icon-calendar {
  background-position: -32px -112px;
}

.ui-icon-cart {
  background-position: -48px -112px;
}

.ui-icon-pencil {
  background-position: -64px -112px;
}

.ui-icon-clock {
  background-position: -80px -112px;
}

.ui-icon-disk {
  background-position: -96px -112px;
}

.ui-icon-calculator {
  background-position: -112px -112px;
}

.ui-icon-zoomin {
  background-position: -128px -112px;
}

.ui-icon-zoomout {
  background-position: -144px -112px;
}

.ui-icon-search {
  background-position: -160px -112px;
}

.ui-icon-wrench {
  background-position: -176px -112px;
}

.ui-icon-gear {
  background-position: -192px -112px;
}

.ui-icon-heart {
  background-position: -208px -112px;
}

.ui-icon-star {
  background-position: -224px -112px;
}

.ui-icon-link {
  background-position: -240px -112px;
}

.ui-icon-cancel {
  background-position: 0 -128px;
}

.ui-icon-plus {
  background-position: -16px -128px;
}

.ui-icon-plusthick {
  background-position: -32px -128px;
}

.ui-icon-minus {
  background-position: -48px -128px;
}

.ui-icon-minusthick {
  background-position: -64px -128px;
}

.ui-icon-close {
  background-position: -80px -128px;
}

.ui-icon-closethick {
  background-position: -96px -128px;
}

.ui-icon-key {
  background-position: -112px -128px;
}

.ui-icon-lightbulb {
  background-position: -128px -128px;
}

.ui-icon-scissors {
  background-position: -144px -128px;
}

.ui-icon-clipboard {
  background-position: -160px -128px;
}

.ui-icon-copy {
  background-position: -176px -128px;
}

.ui-icon-contact {
  background-position: -192px -128px;
}

.ui-icon-image {
  background-position: -208px -128px;
}

.ui-icon-video {
  background-position: -224px -128px;
}

.ui-icon-script {
  background-position: -240px -128px;
}

.ui-icon-alert {
  background-position: 0 -144px;
}

.ui-icon-info {
  background-position: -16px -144px;
}

.ui-icon-notice {
  background-position: -32px -144px;
}

.ui-icon-help {
  background-position: -48px -144px;
}

.ui-icon-check {
  background-position: -64px -144px;
}

.ui-icon-bullet {
  background-position: -80px -144px;
}

.ui-icon-radio-on {
  background-position: -96px -144px;
}

.ui-icon-radio-off {
  background-position: -112px -144px;
}

.ui-icon-pin-w {
  background-position: -128px -144px;
}

.ui-icon-pin-s {
  background-position: -144px -144px;
}

.ui-icon-play {
  background-position: 0 -160px;
}

.ui-icon-pause {
  background-position: -16px -160px;
}

.ui-icon-seek-next {
  background-position: -32px -160px;
}

.ui-icon-seek-prev {
  background-position: -48px -160px;
}

.ui-icon-seek-end {
  background-position: -64px -160px;
}

.ui-icon-seek-start {
  background-position: -80px -160px;
}

/* ui-icon-seek-first is deprecated, use ui-icon-seek-start instead */
.ui-icon-seek-first {
  background-position: -80px -160px;
}

.ui-icon-stop {
  background-position: -96px -160px;
}

.ui-icon-eject {
  background-position: -112px -160px;
}

.ui-icon-volume-off {
  background-position: -128px -160px;
}

.ui-icon-volume-on {
  background-position: -144px -160px;
}

.ui-icon-power {
  background-position: 0 -176px;
}

.ui-icon-signal-diag {
  background-position: -16px -176px;
}

.ui-icon-signal {
  background-position: -32px -176px;
}

.ui-icon-battery-0 {
  background-position: -48px -176px;
}

.ui-icon-battery-1 {
  background-position: -64px -176px;
}

.ui-icon-battery-2 {
  background-position: -80px -176px;
}

.ui-icon-battery-3 {
  background-position: -96px -176px;
}

.ui-icon-circle-plus {
  background-position: 0 -192px;
}

.ui-icon-circle-minus {
  background-position: -16px -192px;
}

.ui-icon-circle-close {
  background-position: -32px -192px;
}

.ui-icon-circle-triangle-e {
  background-position: -48px -192px;
}

.ui-icon-circle-triangle-s {
  background-position: -64px -192px;
}

.ui-icon-circle-triangle-w {
  background-position: -80px -192px;
}

.ui-icon-circle-triangle-n {
  background-position: -96px -192px;
}

.ui-icon-circle-arrow-e {
  background-position: -112px -192px;
}

.ui-icon-circle-arrow-s {
  background-position: -128px -192px;
}

.ui-icon-circle-arrow-w {
  background-position: -144px -192px;
}

.ui-icon-circle-arrow-n {
  background-position: -160px -192px;
}

.ui-icon-circle-zoomin {
  background-position: -176px -192px;
}

.ui-icon-circle-zoomout {
  background-position: -192px -192px;
}

.ui-icon-circle-check {
  background-position: -208px -192px;
}

.ui-icon-circlesmall-plus {
  background-position: 0 -208px;
}

.ui-icon-circlesmall-minus {
  background-position: -16px -208px;
}

.ui-icon-circlesmall-close {
  background-position: -32px -208px;
}

.ui-icon-squaresmall-plus {
  background-position: -48px -208px;
}

.ui-icon-squaresmall-minus {
  background-position: -64px -208px;
}

.ui-icon-squaresmall-close {
  background-position: -80px -208px;
}

.ui-icon-grip-dotted-vertical {
  background-position: 0 -224px;
}

.ui-icon-grip-dotted-horizontal {
  background-position: -16px -224px;
}

.ui-icon-grip-solid-vertical {
  background-position: -32px -224px;
}

.ui-icon-grip-solid-horizontal {
  background-position: -48px -224px;
}

.ui-icon-gripsmall-diagonal-se {
  background-position: -64px -224px;
}

.ui-icon-grip-diagonal-se {
  background-position: -80px -224px;
}

/* Misc visuals
----------------------------------*/

/* Corner radius */
.ui-corner-all,
.ui-corner-top,
.ui-corner-left,
.ui-corner-tl {
  border-top-left-radius: 5px;
}

.ui-corner-all,
.ui-corner-top,
.ui-corner-right,
.ui-corner-tr {
  border-top-right-radius: 5px;
}

.ui-corner-all,
.ui-corner-bottom,
.ui-corner-left,
.ui-corner-bl {
  border-bottom-left-radius: 5px;
}

.ui-corner-all,
.ui-corner-bottom,
.ui-corner-right,
.ui-corner-br {
  border-bottom-right-radius: 5px;
}

/* Overlays */
.ui-widget-overlay {
  background: #999999;
  opacity: 0.3;
  filter: Alpha(Opacity=30);
  /* support: IE8 */
}

.ui-widget-shadow {
  -webkit-box-shadow: 0px 5px 10px #666666;
  box-shadow: 0px 5px 10px #666666;
}

/* loffe added the following: */

.ui-dialog-titlebar {
  background: #dddddd;
}

.dialogWithDropShadow {
  -webkit-box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
  -moz-box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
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
  font-size: 83.25%;
}

.title-com {
  font-weight: bold;
  padding: 0%;
  margin-bottom: 0px;
  font-size: 81.25%;
}

.value {
  padding: 0%;
  margin-bottom: 0px;
  font-size: 81.25%;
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

.custom-button {
  background-color: white !important;
  color: #a30000 !important;
  border-radius: 10px;
  border: 1px solid rgb(194, 0, 0);
}
</style>
