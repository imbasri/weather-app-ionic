<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Prakiraan Cuaca Jakarta</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-refresher slot="fixed" @ionRefresh="handleRefresh($event)">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>

      <!-- Loading State -->
      <div v-if="loading" class="loading-container">
        <ion-spinner name="crescent"></ion-spinner>
        <p>Memuat data cuaca...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="error-container">
        <ion-icon :icon="alertCircleOutline" size="large"></ion-icon>
        <p>{{ error }}</p>
        <ion-button @click="loadWeather">Coba Lagi</ion-button>
      </div>

      <!-- Weather Data -->
      <div v-else>
        <!-- Info Ringkasan -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Jakarta, DKI Jakarta</ion-card-title>
            <ion-card-subtitle>Prakiraan Suhu Per Jam</ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <div class="summary">
              <div class="summary-item">
                <span class="label">Suhu Tertinggi</span>
                <span class="value">{{ maxTemp }}°C</span>
              </div>
              <div class="summary-item">
                <span class="label">Suhu Terendah</span>
                <span class="value">{{ minTemp }}°C</span>
              </div>
              <div class="summary-item">
                <span class="label">Rata-rata Suhu</span>
                <span class="value">{{ avgTemp }}°C</span>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Tabel / List Data -->
        <ion-list-header>
          <ion-label>Data Suhu Per Jam (24 Jam ke Depan)</ion-label>
        </ion-list-header>

        <ion-list>
          <ion-item v-for="(item, index) in weatherList" :key="index">
            <ion-label class="ion-text-wrap">
              <h2>{{ formatTime(item.time) }}</h2>
              <p>{{ formatDate(item.time) }}</p>
            </ion-label>
            <ion-badge slot="end" :color="getTempColor(item.temp)">
              {{ item.temp }}°C
            </ion-badge>
          </ion-item>
        </ion-list>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonBadge,
  IonIcon
} from '@ionic/vue';
import { alertCircleOutline } from 'ionicons/icons';
import { getWeather } from '../services/weather';

const loading = ref(true);
const error = ref('');
const weatherData = ref<{ times: string[]; temperatures: number[] }>({
  times: [],
  temperatures: []
});

// Hitung statistik
const maxTemp = computed(() => {
  if (weatherData.value.temperatures.length === 0) return '-';
  return Math.max(...weatherData.value.temperatures);
});

const minTemp = computed(() => {
  if (weatherData.value.temperatures.length === 0) return '-';
  return Math.min(...weatherData.value.temperatures);
});

const avgTemp = computed(() => {
  if (weatherData.value.temperatures.length === 0) return '-';
  const sum = weatherData.value.temperatures.reduce((a, b) => a + b, 0);
  return (sum / weatherData.value.temperatures.length).toFixed(1);
});

// Format data untuk list
const weatherList = computed(() => {
  return weatherData.value.times.map((time, index) => ({
    time,
    temp: weatherData.value.temperatures[index]
  }));
});

// Format waktu
const formatTime = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
};

const formatDate = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleDateString('id-ID', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
  });
};

// Warna badge berdasarkan suhu
const getTempColor = (temp: number) => {
  if (temp >= 35) return 'danger';
  if (temp >= 30) return 'warning';
  if (temp >= 25) return 'tertiary';
  return 'primary';
};

// Load data
const loadWeather = async () => {
  loading.value = true;
  error.value = '';
  
  try {
    const data = await getWeather();
    weatherData.value = data;
  } catch (err: any) {
    error.value = 'Gagal memuat data cuaca. Periksa koneksi internet Anda.';
    console.error(err);
  } finally {
    loading.value = false;
  }
};

// Refresh handler
const handleRefresh = async (event: CustomEvent) => {
  await loadWeather();
  (event.target as HTMLIonRefresherElement).complete();
};

onMounted(() => {
  loadWeather();
});
</script>

<style scoped>
.loading-container, .error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  gap: 16px;
}

.error-container {
  text-align: center;
  padding: 20px;
}

.summary {
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.summary-item {
  display: flex;
  flex-direction: column;
}

.summary-item .label {
  font-size: 0.8rem;
  color: var(--ion-color-medium);
}

.summary-item .value {
  font-size: 1.4rem;
  font-weight: bold;
}

ion-badge {
  font-size: 1rem;
  padding: 6px 12px;
}
</style>