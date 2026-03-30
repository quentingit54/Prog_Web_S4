// src/services/swapiService.js

// Dictionnaire des images locales (on garde tes noms de fichiers exacts)
const localImages = {
  "Death Star": "/images/Death star.jpg",
  "Executor": "/images/Executor.jpg",
  "Star Destroyer": "/images/Star Destroyer.jpg",
  "CR90 corvette": "/images/CR90 corvette.jpg",
  "Millennium Falcon": "/images/Millennium Falcon.jpg",
  "Rebel transport": "/images/Rebel transport.jpg",
  "Sentinel-class landing craft": "/images/Sentinel-class landing craft.jpg",
  "TIE Advanced x1": "/images/TIE Advanced x1.jpg",
  "X-wing": "/images/X-wing.jpg",
  "Y-wing": "/images/Y-wing.jpg",
  "Slave 1": "/images/slave 1.jpg",
  "Imperial shuttle": "/images/imperial shuttle.jpg",
  "EF76 Nebulon-B escort frigate": "/images/ef76 nebulon-B escort frigate.jpg",
  "A-wing": "/images/a-wing.jpg",
  "Calamari Cruiser": "/images/calamari cruiser.jpg",
  "B-wing": "/images/b-wing.jpg",
  "Republic Cruiser": "/images/republic cruiser.jpg",
  "Droid control ship": "/images/droid control ship.jpg",
  "Naboo fighter": "/images/naboo fighter.jpg",
  "Naboo Royal Starship": "/images/naboo royal starship.jpg",
  "J-type diplomatic barge": "/images/j-type diplomatic barge.jpg",
  "Scimitar": "/images/scimitar.jpg",
  "AA-9 Coruscant freighter": "/images/aa-9 coruscant freighter.jpg",
  "Jedi starfighter": "/images/jedi starfighter.jpg",
  "Republic Assault ship": "/images/republic assault ship.jpg",
  "H-type Nubian yacht": "/images/h-type nubian yacht.jpg",
  "Trade Federation cruiser": "/images/trade federation cruiser.jpg",
  "Solar Sailer": "/images/solar sailler.jpg",
  "Theta-class T-2c shuttle": "/images/theta-class T-2 shuttle.jpg",
  "Republic attack cruiser": "/images/repulbic attack cruiser.jpg",
  "Banking clan frigte": "/images/banking clan frigate.jpg",
  "V-wing": "/images/V-wing.jpg",
  "arc-170": "/images/arc-170.jpg",
  "Naboo star skiff": "/images/Naboo star skiff.jpg",
  "Jedi Interceptor": "/images/Jedi Interceptor.jpg",
  "Belbullab-22 starfighter": "/images/Belbullab-22 starfighter.jpg",
};

export const getWattoStock = async () => {
  try {
    // 1. Récupération des Personnages (Source Akabab - très stable)
    const pResp = await fetch("https://raw.githubusercontent.com/akabab/starwars-api/0.2.1/api/all.json");
    const peopleData = await pResp.json();
    
    // On prend les 20 premiers personnages pour remplir la boutique
    const formattedPeople = peopleData.slice(0, 20).map(p => ({
      id: `cryo-${p.id}`,
      type: 'cryo',
      name: p.name,
      model: "Carte Cryogénique",
      price: Math.floor(Math.random() * 5000) + 1000,
      image: p.image
    }));

    // 2. Récupération des Vaisseaux (SWAPI)
    const sResp = await fetch("https://www.swapi.tech/api/starships?page=1&limit=50");
    const shipData = await sResp.json();
    
    const formattedShips = shipData.results.map(ship => {
      // On vérifie si on a une image locale pour ce nom de vaisseau
      const localImg = localImages[ship.name];
      
      return {
        id: `ship-${ship.uid}`,
        type: 'vaisseau',
        name: ship.name,
        model: "Occasion - Watto Certified",
        // Prix aléatoire si non défini
        price: Math.floor(Math.random() * 50000) + 10000,
        // Priorité à l'image locale, sinon lien GitHub de secours
        image: localImg ? localImg : `https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/starships/${ship.uid}.jpg`
      };
    });

    // Fusion et mélange
    return [...formattedPeople, ...formattedShips].sort(() => 0.5 - Math.random());
  } catch (error) {
    console.error("Erreur lors du chargement du stock :", error);
    return [];
  }
};