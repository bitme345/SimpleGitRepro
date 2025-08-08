import { simpleGit } from 'simple-git';
import * as path from 'path';
import * as fs from 'fs';

const repoUrl = 'https://github.com/steveukx/git-js.git';
const localPath = path.join(process.cwd(), 'repo');

async function start() {
  try 
  {  
    fs.rmSync(localPath, { recursive: true, force: true });
    fs.mkdirSync(localPath, { recursive: true });

    await initRemote(repoUrl);
    for (let i = 0; i < 4; i++) {
      await fetch();
    }
    
    console.log('Sleeping for infinity...');
    setInterval(() => {}, 1000) 
    await new Promise(() => {});
  } catch (error) {
    console.error('Error', error);
    process.exit(1);
  }
}

async function initRemote(repoUrl: string){
  const git = simpleGit(localPath);
  await git.init().addRemote('origin', repoUrl);
}

async function fetch() {
  const git = simpleGit(localPath)
  await git.fetch('origin');
  git.clean()
  console.log('Fetched successfully!');
}


start();
