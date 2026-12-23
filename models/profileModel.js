let profiles = [
    {
        id: 1,
        name: 'Dias Turdaly',
        email: 'dias@example.com',
        professionalTitle: 'Businessman',
        biography: 'Software engineering student.'
    },
    {
        id: 2,
        name: 'Aida Serik',
        email: 'aida@example.com',
        professionalTitle: 'UI Designer',
        biography: 'Designs mobile apps.'
    }
];

let nextId = 3;

function getAll(){
    return profiles;
}

function getById(id){
    return profiles.find((profile) => profile.id === id);
}

function create(data) {
    const profile = {
        id: nextId,
        name: data.name,
        email: data.email,
        professionalTitle: data.professionalTitle,
        biography: data.biography
    };

    nextId = nextId + 1;
    profiles.push(profile);
    return profile;
}

function update(id, data) {
    const profile = getById(id);

    if (!profile) {
        return undefined;
    }

    profile.name = data.name;
    profile.email = data.email;
    profile.professionalTitle = data.professionalTitle;
    profile.biography = data.biography;
    return profile;
}

function remove(id) {
    const profile = getById(id);

    if (!profile) {
        return false;
    }

    profiles = profiles.filter((item) => item.id !== id);
    return true;
}

module.exports = { getAll, getById, create, update, remove };
