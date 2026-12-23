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

function getAll(){
    return profiles;
}

function getById(id){
    return profiles.find((profile) => profile.id === id);
}

module.exports = {getAll, getById};