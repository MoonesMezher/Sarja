import { Helmet } from 'react-helmet-async'

/** @param {{ data: object | object[] }} props */
export const JsonLd = ({ data }) => {
    const schemas = Array.isArray(data) ? data : [data]

    return (
        <Helmet>
            {schemas.map((schema, index) => (
                <script key={index} type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            ))}
        </Helmet>
    )
}
