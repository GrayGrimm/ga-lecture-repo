// Object Fundamentals

//how to create an object
// const music = {
//     currentTrack: 'Just Ken',
//     volume: 70
// }; 

// To grab single value out of object use DOT Notation
// music.currentTrack

// console.log(music.currentTrack);

// Using DOT Notation to add

// music.currentPlaylist = ['Just Ken', 'Hey Blondie', 'What Was I Made For', 'Dance The Night'];


// console.log('Updated object:', music)

// Object Manipulation
// Can use DOT notation to change a value as well
// music.currentTrack = 'Gorgeous Nightmare' // will chane current track

//Deleting Properties

// delete music.currentPlaylist

// console.log('Updated Object:', music);

//To delete items in objects properties
// music.currentPlaylist.splice();

// Methods
const music = {
  currentTrack: 'Just Ken',
  trackIdx: 0,
  currentPlaylist: [{
    title: 'Just Ken',
    artist: 'Ryan Gosling',
    album: 'Barbie The Album',
    length: '3:43',
  }, {
    title: 'Hey Blondie',
    artist: 'Dominic Fike',
    album: 'Barbie The Album',
    length: '2:21',
  }, {
    title: 'What Was I Made For',
    artist: 'Billie Eilish',
    album: 'Barbie The Album',
    length: '3:42',
  }, {
    title: 'Dance The Night',
    artist: 'Dua Lipa',
    album: 'Barbie The Album',
    length: '2:56',
  }],
  volume: 70,
  mute() {
    music.volume = 0;
  },
};

console.log(music);

music.mute(); //calls the function(method) in the object

// console.log(music.currentPlaylist);
console.log('This is the current track:', music.currentPlaylist[music.trackIdx]);

music.next = function() {
    music.trackIdx += 1; // increment the trackIdx by one
    music.currentTrack = music.currentPlaylist[music.trackIdx]; 
    // This allowed the currentTrack to be changed with the next() function
}
music.next();

console.log('This is the updated track:', music);

console.log(music.currentPlaylist[2].artist)
 
//You Do changed the length of What was i made for to 3:54
music.currentPlaylist[2].length = '3:54'

console.log(music.currentPlaylist[2])