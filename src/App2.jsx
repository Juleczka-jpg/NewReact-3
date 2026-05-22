import './App.css'

function CodeSnippet({ title, language }) {
    const sampleCode = `const greet = (name) => {
        console.log(\`Hello, \${name}!\`);
    };

greet('React Developer')`.trim();

    return (
        <>
            <header className="snippet-header">
                <h3 className="snippet-title">{title}</h3>
                <span className="snippet-language">{language}</span>
            </header>

            <pre className="snippet-container">
                <code className="snippet-code">{sampleCode}</code>
            </pre>
        </>
    );
}
export default CodeSnippet;