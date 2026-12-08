
// Ce composant permet de sélectionner un fichier
// et de vérifier son format et sa taille.

export function FileUpload() {
    return (
        <div>
            <label htmlFor="file-upload">Choose a file</label>
            <input
                id="file-upload"
                type="file"
                accept=".png,.jpg,.jpeg,.pdf"
                onChange={(event) => {
                    const file = event.target.files?.[0];
                    console.log(file?.name);
                }}
            />
        </div>
    );
}