import { ref } from 'vue'
import dataService from '../utils/dataService.js'

export function useData() {
  const isLoading = ref(false)
  const loadError = ref(null)

  async function loadProjects() {
    isLoading.value = true
    try {
      return await dataService.getProjects()
    } catch (error) {
      loadError.value = error.message
      return []
    } finally {
      isLoading.value = false
    }
  }

  async function loadTasks() {
    try {
      return await dataService.getTasks()
    } catch (error) {
      return []
    }
  }

  async function loadCommunityItems() {
    try {
      return await dataService.getCommunityItems()
    } catch (error) {
      return []
    }
  }

  async function loadFavorites() {
    try {
      return await dataService.getFavorites()
    } catch (error) {
      return []
    }
  }

  async function loadAgentNodes() {
    try {
      return await dataService.getAgentNodes()
    } catch (error) {
      return []
    }
  }

  function getUsers() {
    return dataService.getUsers()
  }

  function getUserByName(name) {
    return dataService.getUserByName(name)
  }

  function isBackendEnabled() {
    return dataService.isBackendEnabled()
  }

  return {
    isLoading,
    loadError,
    loadProjects,
    loadTasks,
    loadCommunityItems,
    loadFavorites,
    loadAgentNodes,
    getUsers,
    getUserByName,
    isBackendEnabled
  }
}

