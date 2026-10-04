import duskTownUrl from '../../audio/bgm/dusk-town.mp3?url';
import guildTavernUrl from '../../audio/bgm/guild-tavern.mp3?url';
import lanternPianoUrl from '../../audio/bgm/lantern-piano.mp3?url';

export interface MusicTrack {
  id: string;
  title: string;
  mood: string;
  src: string;
}

export const MUSIC_TRACKS: readonly MusicTrack[] = [
  { id: 'dusk-town', title: '黄昏小镇', mood: '旅途将近尾声，炉火刚刚点亮', src: duskTownUrl },
  { id: 'guild-tavern', title: '冒险者公会', mood: '酒馆闲谈与新的委托', src: guildTavernUrl },
  { id: 'lantern-piano', title: '灯火与旧琴', mood: '安静钢琴，适合慢慢逛逛', src: lanternPianoUrl },
];
