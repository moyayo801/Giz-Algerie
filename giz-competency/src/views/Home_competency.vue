<template>

  <body class="">
    <!-- <div id="pageIndex" class="testAnm">I</div> -->
    <div id="wrapper">
      <div class="wrapperContent">
        <!-- b:: content area -->
        <!-- Accessibility -->
        <div id="content">
          <!-- <div id="actusername" class="testAnm"></div> -->
          <!--  ########################## GutachterDB-Panel Start ##################################################################### -->

          <div class="mainFrame" id="accessContent">
            <table cellpadding="0," cellspacing="0" width="90%">
              <tbody>
                <tr>
                  <td>
                    <h1 data-i18n="searchPanel.gdb_headline">
                      National Consultancy Database - Algeria
                    </h1>
                  </td>
                  <td align="right">
                    <div id="languageSelection">
                      <a style="margin-right: 5px" title="German" id="lng_de"
                        class="hidden-sm-down languageSelector">DE</a>
                      <a title="English" id="lng_en" class="hidden-sm-down languageSelector active">EN</a>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <div id="dialogDetails"></div>
          </div>
          <!--  ########################## GutachterDB-Panel Ende ##################################################################### -->
        </div>
      </div>
    </div>

    <div v-if="currentComponent == 'name'">
      <Name />
    </div>
    <div v-if="currentComponent == 'competency'">
      <Competency />
    </div>
    <div v-if="currentComponent == 'support'">
      <Admin />
    </div>
  </body>
</template>

<script>
import Name from "../components/Name2.vue";
import Competency from "../components/Competency2.vue";
import Support from "../components/Support.vue";
import Admin from "../views/Login.vue";
export default {
  components: { Name, Competency, Support, Admin },
  data() {
    return {
      currentLang: "EN", // default language
      currentComponent: "competency",
    };
  },
  methods: {
    setLanguage(lang) {
      this.currentLang = lang; // Update the language based on user click
    },
    setComponent(component) {
      this.currentComponent = component; // Update the active component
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
  padding: 30px 0 0px 0;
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
  padding: 6px 8px 6px 8px;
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

select.form-control {
  border-radius: 6px;
  border: 1px solid #ccc;
  height: 26px;
  margin-bottom: 8px;
  padding: 4px;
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

a {
  text-decoration: none;
}
</style>
