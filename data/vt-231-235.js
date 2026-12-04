/*
 * vt-231-235.js — Lukas's vocab quiz on Tuesday 8.12.2026: "gentleman (p. 231) => positive (p. 235)".
 * From Chris's photos (4 Dec 2026) of the Vocabulary pages at the back of Green Line 2:
 *   S. 231 (Unit 2, end of Check-in texts) · S. 232 (Unit 2: Stations 3–6, Story) · S. 233 (Story "I'm a mudlark")
 *   S. 234 (Unit 2: Story end, Unit task, Check-out; Unit 3 Check-in) · S. 235 (Unit 3 "Star of the internet").
 * English word + the book's German meaning. Example sentences are our own (not copied from the book).
 * Load after vocab.js / ka2-book.js.
 */
(function (root) {
  'use strict';
  var D = root.EB.data, UNIT = 'gl2-vt1';

  var unit = { id: UNIT, year: 6, book: 'Green Line 2', name: 'Vokabeltest 8.12.', short: 'Vokabeltest', title: 'gentleman (S. 231) bis positive (S. 235)', order: 21 };
  var W = [
    // S. 231
    ['231', 'gentleman', 'Gentleman; feiner Herr', 'noun', 'Thank you for helping – you are a real gentleman.', { note: 'Mehrzahl: gentlemen', deAlt: ['feiner Herr', 'Herr'] }],
    ['231', '(to) wake up', 'aufwachen; aufwecken', 'verb', 'I woke up at seven this morning.', { note: 'wake up – woke up' }],
    ['231', 'night', 'Nacht', 'noun', 'The nights are long in winter.'],
    ['231', 'victim', 'Opfer', 'noun', 'The police talked to the victim.'],
    ['231', 'Victorian', 'viktorianisch; Viktorianer', 'adj', 'This is a Victorian house from the 19th century.', { deAlt: ['Viktorianerin'] }],
    ['231', 'serial killer', 'Serienmörder', 'noun', 'Jack the Ripper was a serial killer in Victorian London.', { deAlt: ['Serienmörderin'] }],
    ['231', 'dirty', 'dreckig; schmutzig', 'adj', 'My football boots are very dirty.'],
    ['231', 'rat', 'Ratte', 'noun', 'There were lots of rats in old London.'],
    ['231', 'terrible', 'schrecklich; schlimm; furchtbar', 'adj', 'The weather was terrible yesterday.'],
    ['231', 'disease', 'Krankheit', 'noun', 'Dirty water can bring diseases.'],
    // S. 232
    ['232', 'perspective', 'Perspektive; Blickwinkel', 'noun', 'Tell the story from the dog\'s perspective.'],
    ['232', '(to) be called', 'heißen; genannt werden', 'verb', 'Our dog is called Robin.'],
    ['232', 'so', 'damit', 'conj', 'Speak slowly so I can understand you.'],
    ['232', '(to) go on', 'weitergehen; weitermachen; fortfahren', 'verb', 'Please go on – the story is exciting!', { deAlt: ['weiterführen', 'weitermachen', 'fortfahren'] }],
    ['232', 'headset', 'Kopfhörer', 'noun', 'I need my headset for the video call.', { deAlt: ['Headset'] }],
    ['232', 'prince', 'Prinz', 'noun', 'The prince lives in a palace.'],
    ['232', 'setting', 'Einstellung', 'noun', 'You can change the settings on your phone.'],
    ['232', '(to) build', 'bauen; aufbauen', 'verb', 'They built a big sandcastle on the beach.', { note: 'build – built' }],
    ['232', 'castle', 'Schloss; Burg', 'noun', 'Windsor Castle is very old.', { note: 'Das t wird nicht gesprochen.' }],
    ['232', 'zoo', 'Zoo; Tierpark', 'noun', 'London Zoo has penguins.'],
    ['232', 'lion', 'Löwe', 'noun', 'The lion is sleeping.'],
    ['232', 'bear', 'Bär', 'noun', 'A bear likes honey.'],
    ['232', 'mudlark', 'jemand, der im Schlamm nach Sachen sucht', 'noun', 'The mudlark found an old coin in the mud.', { deAlt: ['Schlammsucher', 'Schlammsammler', 'jemand der im Schlamm sucht', 'jemand der im Schlamm nach Sachen sucht'] }],
    ['232', 'far', 'weit', 'adj', 'Is the station far from here?'],
    ['232', 'silver', 'Silber', 'noun', 'Her ring is made of silver.'],
    ['232', 'arm', 'Arm', 'noun', 'He broke his arm.'],
    ['232', '(to) try on', 'anprobieren', 'verb', 'Can I try on these shoes?'],
    ['232', '(to) grab', 'greifen; ergreifen; schnappen', 'verb', 'The dog grabbed my sandwich.'],
    ['232', 'wrist', 'Handgelenk', 'noun', 'I wear my watch on my left wrist.'],
    ['232', '(to) take off', 'abnehmen; herunternehmen; ausziehen', 'verb', 'Take off your jacket, it\'s warm in here.', { note: 'take off – took off' }],
    ['232', '(to) be careful', 'vorsichtig sein; aufpassen', 'verb', 'Be careful – the floor is wet!'],
    ['232', '(to) drop', 'fallen lassen; fallen', 'verb', 'Don\'t drop the glass!', { deAlt: ['fallen lassen', 'fallen'] }],
    ['232', '(to) roll off', 'wegrollen; herunterrollen', 'verb', 'The ball rolled off the table.'],
    ['232', 'It\'s gone.', 'Es ist weg.', 'phrase', 'Where\'s my pen? It\'s gone!', { enAlt: ['It is gone', 'Its gone'] }],
    ['232', '(to) be lucky', 'Glück haben', 'verb', 'We were lucky – the bus was late too.', { note: 'lucky = Glück haben · happy = glücklich, froh' }],
    // S. 233
    ['233', 'The tide is out.', 'Es ist Ebbe.', 'phrase', 'The tide is out, so we can walk on the shore.', { enAlt: ['the tide is out'] }],
    ['233', 'mud', 'Schlamm', 'noun', 'My shoes are full of mud.'],
    ['233', 'shore', 'Ufer; Küste', 'noun', 'We walked along the shore of the river.'],
    ['233', 'muddy', 'schlammig', 'adj', 'The path is very muddy after the rain.'],
    ['233', 'wet', 'nass', 'adj', 'My socks are wet.'],
    ['233', 'bucket', 'Eimer', 'noun', 'Put the shells in the bucket.'],
    ['233', 'trowel', 'kleiner Spaten', 'noun', 'The mudlark digs with a trowel.', { deAlt: ['Kelle', 'Schaufel', 'kleine Schaufel'] }],
    ['233', 'pollution', 'Verschmutzung', 'noun', 'Plastic is a big pollution problem.', { deAlt: ['Umweltverschmutzung'] }],
    ['233', 'dead', 'tot', 'adj', 'The plant is dead – we forgot to water it.', { note: 'dead → death (Tod)' }],
    ['233', '(to) wash up', 'angespült werden', 'verb', 'Old bottles wash up on the shore.', { deAlt: ['anspülen', 'angeschwemmt werden'] }],
    ['233', 'human', 'menschlich; Menschen-', 'adj', 'This is a human bone, not an animal bone.', { deAlt: ['Mensch', 'menschlich'] }],
    ['233', 'body', 'Körper', 'noun', 'Sport is good for your body.'],
    ['233', 'yuk', 'igitt', 'other', 'Yuk! This milk is old.', { enAlt: ['yuck'] }],
    ['233', '(to) go back to', 'zurückgehen auf', 'verb', 'This tradition goes back to the Middle Ages.'],
    ['233', '(the) most', 'der/die/das meiste; die meisten', 'pron', 'Most of my friends like football.', { deAlt: ['die meisten', 'das meiste', 'der meiste', 'die meiste', 'am meisten'] }],
    ['233', 'broken', 'kaputt; gebrochen', 'adj', 'My phone is broken.', { note: 'broken → to break' }],
    ['233', 'not any more', 'nicht mehr', 'adv', 'I don\'t live there any more.', { enAlt: ['not anymore', 'any more', 'anymore'] }],
    ['233', '(to) hold', 'halten; festhalten', 'verb', 'Can you hold my bag, please?', { note: 'hold – held' }],
    ['233', 'piece', 'Stück', 'noun', 'Can I have a piece of pizza?'],
    ['233', 'clay pipe', 'Tonpfeife', 'noun', 'The mudlark found an old clay pipe.'],
    ['233', 'lucky charm', 'Glücksbringer; Talisman', 'noun', 'This coin is my lucky charm.'],
    ['233', 'treasure', 'Schatz', 'noun', 'The pirates hid their treasure.'],
    ['233', '(to) notice', 'bemerken; wahrnehmen', 'verb', 'I didn\'t notice the new sign.'],
    ['233', 'coin', 'Münze', 'noun', 'Robin gets a coin for every right answer.'],
    ['233', '(to) scream', 'schreien; kreischen', 'verb', 'The children screamed on the roller coaster.'],
    ['233', '(to) pull', 'ziehen', 'verb', 'Pull the door, don\'t push it.'],
    ['233', 'suddenly', 'plötzlich; auf einmal', 'adv', 'Suddenly the lights went out.'],
    ['233', 'rock', 'Fels; Stein', 'noun', 'We sat on a big rock.', { deAlt: ['Felsen'] }],
    // S. 234
    ['234', 'You\'re going to be cut off.', 'Dir wird der Weg abgeschnitten.', 'phrase', 'Come back – the water is coming! You\'re going to be cut off.', { enAlt: ['You are going to be cut off', 'you\'re going to be cut off'] }],
    ['234', 'dramatic', 'dramatisch', 'adj', 'The end of the film was very dramatic.'],
    ['234', 'safely', 'sicher', 'adv', 'The plane landed safely.'],
    ['234', 'onto', 'auf; auf … hinauf', 'prep', 'The cat jumped onto the table.'],
    ['234', 'idiot', 'Idiot; Idiotin', 'noun', 'I felt like an idiot when I fell over.', { note: 'Achtung Betonung: [ˈɪdiət]' }],
    ['234', 'difference', 'Unterschied', 'noun', 'What\'s the difference between these two pictures?', { note: 'difference → different' }],
    ['234', 'wine', 'Wein', 'noun', 'France is famous for its wine.'],
    ['234', 'budget', 'Etat; Budget', 'noun', 'Our budget for the class trip is 20 pounds each.'],
    ['234', 'at least', 'mindestens; wenigstens', 'phrase', 'You need at least two hours for the museum.'],
    ['234', 'for free', 'umsonst; kostenlos', 'phrase', 'Many museums in London are for free.', { enAlt: ['free'] }],
    ['234', '(to) feed', 'füttern; ernähren', 'verb', 'Please feed the cat before school.', { note: 'feed – fed' }],
    ['234', 'That isn\'t allowed.', 'Das ist nicht erlaubt.; Das darf man nicht.', 'phrase', 'You can\'t use your phone in class. That isn\'t allowed.', { enAlt: ['That is not allowed', 'that isn\'t allowed'], deAlt: ['Das ist nicht erlaubt', 'Das darf man nicht'] }],
    ['234', 'athlete', 'Athlet; Leichtathlet', 'noun', 'The athletes ran 400 metres.', { deAlt: ['Athletin', 'Leichtathletin', 'Sportler'] }],
    ['234', 'everybody', 'jeder; alle', 'pron', 'Everybody in my class has a bike.', { enAlt: ['everyone'] }],
    ['234', 'trail', 'Weg; Pfad; Spur', 'noun', 'We followed the bike trail through the park.', { note: 'S. 231: Spur · S. 234: Weg, Pfad' }],
    ['234', 'dinosaur', 'Dinosaurier', 'noun', 'Dinosaurs lived millions of years ago.'],
    ['234', 'future', 'Zukunft', 'noun', 'What do you want to be in the future?'],
    ['234', 'score', 'Punktestand; Spielstand', 'noun', 'The score was 3–1 for our team.', { deAlt: ['Spielstand', 'Ergebnis'] }],
    // S. 235
    ['235', '(to) upload', 'hochladen (ins Internet)', 'verb', 'She uploaded her video yesterday.', { deAlt: ['hochladen'] }],
    ['235', '(to) want sb to do sth', 'wollen, dass jmd. etw. tut', 'verb', 'I want you to stay.', { note: 'Nie "want that" sagen! Ich will, dass du bleibst. = I want you to stay.', enAlt: ['want somebody to do something', 'to want somebody to do something'], deAlt: ['wollen dass jemand etwas tut', 'wollen, dass jemand etwas tut'] }],
    ['235', 'social network', 'soziales Netzwerk', 'noun', 'Which social networks do your friends use?'],
    ['235', '(to) share', 'teilen', 'verb', 'Can I share your umbrella?'],
    ['235', '(to) create', 'schaffen; erschaffen; erfinden; erstellen', 'verb', 'We created a poster for our project.'],
    ['235', 'profile', 'Profil; Porträt', 'noun', 'Don\'t put your address on your profile.'],
    ['235', 'percent', 'Prozent', 'noun', 'Fifty percent of the class walk to school.', { enAlt: ['per cent'] }],
    ['235', 'messaging', 'Kommunikation über digitale Nachrichtendienste', 'noun', 'Messaging is how most teenagers talk to their friends.', { deAlt: ['Nachrichten schreiben', 'Nachrichtendienste', 'Chatten', 'Kommunikation über Nachrichtendienste'] }],
    ['235', 'site', 'Website', 'noun', 'This site has good videos about animals.', { deAlt: ['Webseite', 'Internetseite'] }],
    ['235', '(to) stream', 'streamen', 'verb', 'We stream films on the TV.'],
    ['235', '(to) download', 'herunterladen (aus dem Internet)', 'verb', 'Download the app for free.', { deAlt: ['herunterladen', 'runterladen'], note: 'download ↔ upload' }],
    ['235', '(to) research', 'recherchieren; erforschen; untersuchen', 'verb', 'We researched the Golden Gate Bridge for our project.'],
    ['235', 'file', 'Datei', 'noun', 'Save the file on your laptop.'],
    ['235', 'conference', 'Konferenz; Tagung', 'noun', 'The teachers have a conference today.'],
    ['235', 'series', 'Serie', 'noun', 'My favourite TV series is about dragons.', { note: 'Mehrzahl auch: series' }],
    ['235', 'research', 'Recherche; Forschung; Untersuchung', 'noun', 'Scientists do research on new medicines.', { note: 'kein Plural' }],
    ['235', '(to) communicate', 'kommunizieren; sich verständigen', 'verb', 'We communicate with our cousins by video call.'],
    ['235', 'addicted (to)', 'süchtig (nach)', 'adj', 'Some people are addicted to their phones.', { enAlt: ['addicted', 'addicted to'], deAlt: ['süchtig'] }],
    ['235', 'reliable', 'verlässlich; zuverlässig; vertrauenswürdig', 'adj', 'Our bus driver is very reliable – he is never late.'],
    ['235', '(to) trust', 'vertrauen', 'verb', 'I trust my best friend.'],
    ['235', '(to) limit (to)', 'limitieren (auf); begrenzen (auf); beschränken (auf)', 'verb', 'Mum limits my screen time to one hour.', { enAlt: ['limit', 'to limit', 'limit to'], deAlt: ['limitieren', 'begrenzen', 'beschränken'] }],
    ['235', 'positive', 'positiv; bejaht', 'adj', 'Try to give positive feedback.']
  ];
  var words = W.map(function (x) {
    var o = x[5] || {};
    var slug = x[1].toLowerCase().replace(/^\(to\)\s*/, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
    return { id: UNIT + '-' + slug, en: x[1], de: x[2], type: x[3], example: x[4] || '', unit: UNIT, year: 6, page: x[0],
             enAlt: o.enAlt, deAlt: o.deAlt, note: o.note, tags: ['Buchseite', 'Vokabeltest'] };
  });
  D.vocab.units.push(unit);
  D.vocab.words = D.vocab.words.concat(words);

  // the quiz itself: own button on the home screen (separate from the Klassenarbeit on 7.12.)
  D.vocabTest = { id: 'vt-2026-12-08', date: '2026-12-08', label: 'Vokabeltest', pages: 'S. 231–235', units: [UNIT] };
})(typeof window !== 'undefined' ? window : globalThis);
