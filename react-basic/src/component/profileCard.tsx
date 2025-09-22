type ProfileCard = {
    nama : string;
    alamat : string;
    hobi : string;
}

const ProfileCard = () =>{

    const nama = 'Sofariah';
    const alamat = 'Leles';
    const hobi = 'Main';


return (
    <div className ='card'>
        <p>Nama : {nama} </p>
        <p>Alamat : {alamat} </p>
        <p>Hobby : {hobi} </p>
    </div>
)}
export default ProfileCard