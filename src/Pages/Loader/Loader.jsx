// Full-screen loading page: the 88 fills up, over and over, until the page's photos are showing.
// Its styles live in index.html, where the same markup paints before any JavaScript has arrived.
export const Loader = ({ loading }) => {
    return (
        <div className={`loader ${loading ? '' : 'loader-done'}`} role='status' aria-label='Loading' aria-hidden={!loading}>
            <div className='loader-logo'><span /></div>
        </div>
    )
}
