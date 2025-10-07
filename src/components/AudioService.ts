class AudioService {
  private playing = false;
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;

    try {
      this.isInitialized = true;
      console.log('Audio service initialized (simulated)');
    } catch (error) {
      console.error('Failed to initialize audio service:', error);
      this.isInitialized = true;
    }
  }

  async playAlarmSound() {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      this.playing = true;
      console.log('🔊 Alarm sound playing (simulated)');

      setTimeout(() => {
        console.log('🔊 Alarm sound continues...');
      }, 2000);
    } catch (error) {
      console.error('Failed to play alarm sound:', error);
      console.log('🔊 Playing alarm sound (simulated)');
    }
  }

  async stopAlarmSound() {
    try {
      this.playing = false;
      console.log('🔇 Alarm sound stopped (simulated)');
    } catch (error) {
      console.error('Failed to stop alarm sound:', error);
    }
  }

  async pauseAlarmSound() {
    try {
      this.playing = false;
      console.log('⏸️ Alarm sound paused (simulated)');
    } catch (error) {
      console.error('Failed to pause alarm sound:', error);
    }
  }

  async resumeAlarmSound() {
    try {
      this.playing = true;
      console.log('▶️ Alarm sound resumed (simulated)');
    } catch (error) {
      console.error('Failed to resume alarm sound:', error);
    }
  }

  async setVolume(volume: number) {
    try {
      const clampedVolume = Math.max(0, Math.min(1, volume));
      console.log(`🔊 Volume set to ${Math.round(clampedVolume * 100)}% (simulated)`);
    } catch (error) {
      console.error('Failed to set volume:', error);
    }
  }

  isPlaying(): boolean {
    return this.playing;
  }

  async cleanup() {
    await this.stopAlarmSound();
    console.log('🧹 Audio service cleaned up (simulated)');
  }
}

export const audioService = new AudioService();
