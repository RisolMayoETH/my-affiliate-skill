// Offline response fixture. Never send the test script to a provider.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const audio_base64=execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=440:duration=4.3','-f','mp3','pipe:1']).toString('base64');
globalThis.fetch=async (_url,options)=>{
  const body=JSON.parse(options.body);
  fs.appendFileSync(process.env.TEST_BODY,JSON.stringify(body)+'\n');
  const characters=[...body.text];
  const alignment={characters,
    character_start_times_seconds:characters.map((_,i)=>4*i/characters.length),
    character_end_times_seconds:characters.map((_,i)=>4*(i+1)/characters.length)};
  return {ok:true,json:async()=>({audio_base64,alignment})};
};
