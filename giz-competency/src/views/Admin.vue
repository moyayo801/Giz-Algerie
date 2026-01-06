<template>
  <div class="main-container">
    <!-- Navbar -->
    <nav class="navbar">
      <div class="navbar-title">Admin Panel</div>
      <div class="language-switch">
        <span class="language" :class="{ active: currentLang === 'DE' }" @click="setLanguage('DE')">
          DE
        </span>
        <span class="language" :class="{ active: currentLang === 'EN' }" @click="setLanguage('EN')">
          EN
        </span>
        <span class="language" @click="this.$router.push({ name: 'home' })">
          <v-tooltip text="Home" location="top" opacity=0.5>
            <template v-slot:activator="{ props }">
              <v-icon v-bind="props" size="20" style="margin-bottom: 2px" small>mdi-home </v-icon>
            </template>
          </v-tooltip>

        </span>
        <span class="language" @click="setComponent('reset')">
          <v-tooltip text="change password" location="top" opacity=0.5>
            <template v-slot:activator="{ props }">
              <v-icon v-bind="props" size="20" style="margin-bottom: 2px" small>mdi-lock-reset</v-icon>
            </template>
          </v-tooltip>
        </span>
        <span class="language" @click="logoutAdmin">
          <v-tooltip text="exit" location="top" opacity=0.5>
            <template v-slot:activator="{ props }">
              <v-icon v-bind="props" size="18" style="margin-bottom: 2px" small>mdi-logout</v-icon>
            </template>
          </v-tooltip>
        </span>
      </div>
    </nav>

    <!-- Line separator -->
    <div class="separator"></div>
    <!-- Buttons to switch components -->
    <div class="component-switch">
      <span class="switch-text" :class="{ active: currentComponent === 'Consultants' }"
        @click="setComponent('Consultants')">
        Consultants
      </span>
      <span v-if="this.$store.state.user.profil == 'admin'" class="separator">|</span>
      <span v-if="this.$store.state.user.profil == 'admin'" class="switch-text"
        :class="{ active: currentComponent === 'competency' }" @click="setComponent('competency')">
        Competency Level
      </span>
      <span v-if="this.$store.state.user.profil == 'admin'" class="separator">|</span>
      <span v-if="this.$store.state.user.profil == 'admin'" class="switch-text"
        :class="{ active: currentComponent === 'frontend' }" @click="setComponent('frontend')">
        Frontend
      </span>
      <span v-if="this.$store.state.user.profil == 'admin'" class="separator">|</span>
      <span v-if="this.$store.state.user.profil == 'admin'" class="switch-text"
        :class="{ active: currentComponent === 'admin' }" @click="setComponent('admin')">
        Accounts
      </span>
    </div>
    <!-- Main content -->
    <div v-if="currentComponent == 'Consultants'">
      <Consultants @update-parent="setComponent" />
    </div>
    <div v-if="currentComponent == 'add'">
      <AddConsultant @update-parent="setComponent" />
    </div>
    <div v-if="currentComponent == 'competency'">
      <Competencylevel />
    </div>
    <div v-if="currentComponent == 'frontend'">
      <Frontend />
    </div>
    <div v-if="currentComponent == 'register'">
      <Register @update-parent="setComponent" />
    </div>
    <div v-if="currentComponent == 'admin'">
      <Admins @update-parent="setComponent" />
    </div>
    <div v-if="currentComponent == 'reset'">
      <ChangePassword @update-parent="setComponent" />
    </div>
  </div>
</template>

<script>
import AddConsultant from "../components/addConsultant.vue";
import Consultants from "../components/Consultants.vue";
import Competencylevel from "../components/Competencylevel.vue";
import Frontend from "../components/Frontend.vue";
import Register from "./register.vue";
import Admins from "../components/admins.vue";
import ChangePassword from "./ChangePassword.vue";
export default {
  components: {
    Consultants,
    AddConsultant,
    Competencylevel,
    Frontend,
    Register,
    Admins,
    ChangePassword
  },
  data() {
    return {
      currentLang: "EN", // default language
      currentComponent: "Consultants",
    };
  },
  /*     mounted() {
      if (this.$store.state.user.profil=='consultant') {
        this.checkConsultant();
      }
  }, */
  methods: {
    setLanguage(lang) {
      this.currentLang = lang; // Update the language based on user click
    },
    setComponent(component) {
      this.currentComponent = component; // Update the active component
    },
    async logoutAdmin() {
      try {
        const refresh_token = localStorage.getItem("refreshToken");
        console.log(refresh_token);

        const response = await this.$axios.post("GCP/admin/logout/", {
          refresh_token: refresh_token,
        });
        console.log(response);
        /*         const { access, refresh, user } = response; // Make sure to extract response.data

        

        // Save tokens and user data to Vuex store
        this.$store.dispatch('login', { access, refresh, user }); */

        // Redirect to admin dashboard
        this.$store.dispatch("logout");
        this.$router.push({ name: "home" });
      } catch (error) {

        this.errorMessage =
          error.response?.data?.error || "Logout failed. Please try again.";
      }
    },
    async checkConsultant() {
      try {
        // Make the API call to check consultant entry
        const response = await this.$axios.get(`/GCP/check-consultant-entry/`, {
          headers: {
            Authorization: `Bearer ${this.$store.state.accessToken}`, // Use the token stored locally
          },
        });
        console.log(response);

        if (response.status === 200) {
          this.currentComponent = "Consultants";
        } else {
          this.currentComponent = "add";
        }
      } catch (error) {
        console.error("Error checking consultant entry:", error);
      }
    },
  },
};
</script>

<style scoped>
.main-container {
  margin: 2% 2.5%;
}

.navbar {
  width: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0px;
  margin-bottom: 5px;
}

.navbar-title {
  font-size: 28px;
  font-weight: bold;
}

.language-switch {
  display: flex;
  gap: 10px;
}

.language {
  cursor: pointer;
  color: rgb(194, 0, 0);
  font-weight: 500;
}

.language.active {
  text-decoration: underline;
  text-decoration-thickness: 10%;
}

/* Line separator */
.separator {
  height: 1px;
  background-color: #ccc;
}

.component-switch {
  display: flex;
  justify-content: flex-end;
  gap: 20px;
  padding: 20px 0;
}

.switch-text {
  cursor: pointer;
  color: rgb(194, 0, 0);
  font-weight: bold;
}

.switch-text.active {
  color: black;
}

.switch-text:hover {
  color: black;
}

.v-tooltip :deep(.v-overlay__content) {
  background-color: white !important;
  /* Your desired background color */
  color: #000 !important;
  /* Text color */
  border-radius: 3px;
  /* Optional: Rounded corners */
  font-weight: 400;
  /* Optional: Make the text bold */
  font-size: 12px;
  opacity: 0.7 !important;
  /* Optional: Adjust opacity */
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
  /* Optional: Add a shadow */
  border: 1px solid rgba(0, 0, 0, 0.377);
}
</style>
