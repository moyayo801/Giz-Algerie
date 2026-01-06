<template>
  <div>
    <div class="content">
      <h1>Competency Level</h1>
      <p>Here you can manage the GIZ Competency Levels.<br /></p>
    </div>

    <!-- Navigation Sidebar -->
    <div class="navigation-card">
      <span class="switch-text" :class="{ active: currentComponent === 'type' }" @click="setComponent('type')">
        Type of Competency
      </span>
      <span class="switch-text" :class="{ active: currentComponent === 'professionalField' }"
        @click="setComponent('professionalField')">
        Professional Field
      </span>
      <span class="switch-text" :class="{ active: currentComponent === 'focalTopic' }"
        @click="setComponent('focalTopic')">
        Focal Topic
      </span>
      <span class="switch-text" :class="{ active: currentComponent === 'specialization' }"
        @click="setComponent('specialization')">
        Specialization
      </span>
    </div>

    <!-- Main Content Area -->
    <div class="content-container">
      <div v-if="currentComponent === 'type'" class="content-full">
        <CompetencyType />
      </div>
      <div v-if="currentComponent === 'professionalField'" class="content-full">
        <ProfessionalField />
      </div>
      <div v-if="currentComponent === 'focalTopic'" class="content-full">
        <FocalTopic />
      </div>
      <div v-if="currentComponent === 'specialization'" class="content-full">
        <Specialization />
      </div>
    </div>
  </div>
</template>

<script>
import CompetencyType from "./competencyType.vue";
import FocalTopic from "./focalTopic.vue";
import ProfessionalField from "./professionalField.vue";
import Specialization from "./specialization.vue";
export default {
  components: { CompetencyType, ProfessionalField, FocalTopic, Specialization },
  data() {
    return {
      currentLang: "EN", // default language
      currentComponent: "type",
    };
  },
  methods: {
    setComponent(component) {
      this.currentComponent = component;
    },
  },
};
</script>

<style scoped>
.main-container {
  margin: 2% 2.5%;
  display: flex;
  flex-direction: column;
}

.content {
  padding: 15px;
}

.navigation-card {
  display: flex;
  flex-direction: column;
  /* Stacks the items vertically */
  margin-top: 15vh;
  position: fixed;
  width: 300px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 15px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.nav-title {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 10px;
  text-align: center;
}

.switch-text {
  margin-bottom: 12px;
  padding: 15px;
  cursor: pointer;
  color: rgb(194, 0, 0);
  font-weight: bold;
  display: block;
  /* Ensures the spans take up full width and stack properly */
}

.switch-text.active {
  color: black;
}

.switch-text:hover {
  color: black;
}

.content-container {
  display: flex;
  flex-grow: 1;
  margin-left: 320px;
  /* Push the content to the right to accommodate the navigation card */
}

.content-full {
  flex: 1;
  /* Full width for the default content */
}

.content-right {
  width: 55%;
  /* Restrict the width to 55% */
  margin-left: auto;
  /* Push the component to the right */
}
</style>
