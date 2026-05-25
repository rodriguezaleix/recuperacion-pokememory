const DB_URL = 'https://pokememory-5f574-default-rtdb.europe-west1.firebasedatabase.app';

let mockUsers = {};
let mockRankings = {
  'mock-ranking-1': { userId: '1', username: 'Test User', email: 'test@test.com', timeSecs: 120, cardsNumber: 4 }
};
export async function checkEmailExists(email) {
  try {
    const res = await fetch(`${DB_URL}/users.json`);
    if (!res.ok) throw new Error('DB not reachable');
    const data = await res.json();
    if (!data) return null;
    
    for (const [id, user] of Object.entries(data)) {
      if (user.email === email) {
        return { id, ...user };
      }
    }
    return null;
  } catch (error) {
    console.error('Error fetching users, using mock data', error);
    for (const [id, user] of Object.entries(mockUsers)) {
      if (user.email === email) {
        return { id, ...user };
      }
    }
    return null;
  }
}

export async function registerUser(username, email) {
  try {
    const res = await fetch(`${DB_URL}/users.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email })
    });
    if (!res.ok) throw new Error('DB not reachable');
    const data = await res.json();
    return data.name; 
  } catch (error) {
    console.error('Error registering user, using mock data', error);
    const mockId = 'mock-user-' + Date.now();
    mockUsers[mockId] = { username, email };
    return mockId;
  }
}

export async function updateUser(id, username) {
  try {
    const res = await fetch(`${DB_URL}/users/${id}.json`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username })
    });
    if (!res.ok) throw new Error('DB not reachable');
    return id;
  } catch (error) {
    console.error('Error updating user, using mock data', error);
    if (mockUsers[id]) {
      mockUsers[id].username = username;
    }
    return id;
  }
}

export async function getUser(id) {
  try {
    const res = await fetch(`${DB_URL}/users/${id}.json`);
    if (!res.ok) throw new Error('DB not reachable');
    return await res.json();
  } catch (error) {
    console.error('Error getting user, using mock data', error);
    return mockUsers[id] || null;
  }
}

export async function saveRanking(userId, username, email, timeSecs, cardsNumber) {
  try {
    const res = await fetch(`${DB_URL}/rankings.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, username, email, timeSecs, cardsNumber })
    });
    if (!res.ok) throw new Error('DB not reachable');
    const data = await res.json();
    return data.name;
  } catch (error) {
    console.error('Error saving ranking, using mock data', error);
    const mockId = 'mock-ranking-' + Date.now();
    mockRankings[mockId] = { userId, username, email, timeSecs, cardsNumber };
    return mockId;
  }
}

export async function getRankings() {
  try {
    const res = await fetch(`${DB_URL}/rankings.json`);
    if (!res.ok) throw new Error('DB not reachable');
    const data = await res.json();
    if (!data) return [];
    
    return Object.entries(data).map(([id, r]) => ({ id, ...r }));
  } catch (error) {
    console.error('Error fetching rankings, using mock data', error);
    return Object.entries(mockRankings).map(([id, r]) => ({ id, ...r }));
  }
}

export async function fetchPokemonImage(id) {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();
    return data.sprites.front_default;
  } catch (error) {
    console.error('Error fetching pokemon', error);
    return null;
  }
}
// Helper for API handling
