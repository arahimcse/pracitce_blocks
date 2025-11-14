import { Fragment } from '@wordpress/element';
import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody, SelectControl, TextControl, RangeControl } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import './editor.scss';

export default function Edit( { attributes, setAttributes } ) {
    const { postType, postsPerPage, taxonomy, term, metaKey, metaValue, orderby, order } = attributes;

    // Fetch taxonomies for the selected post type for dropdown (editor-only)
    const taxonomies = useSelect( ( select ) => {
        if ( ! postType ) return [];
        const all = select( 'core' ).getTaxonomies();
        if ( ! all ) return [];
        return Object.values(all).filter(t => t.types && t.types.includes(postType));
    }, [postType] );

    const taxonomyOptions = [{ label: __('— Select —'), value: '' }, ...taxonomies.map(t => ({ label: t.labels.name, value: t.slug }))];

    return (
        <Fragment>
            <InspectorControls>
                <PanelBody title={ __('Query Settings') } initialOpen={ true }>
                    <SelectControl
                        label={ __('Post type') }
                        value={ postType }
                        options={ [
                            { label: 'Post', value: 'post' },
                            { label: 'Page', value: 'page' },
                            // You can dynamically populate — simplified here
                        ] }
                        onChange={ (val) => setAttributes({ postType: val }) }
                    />
                    <RangeControl
                        label={ __('Posts per page') }
                        value={ postsPerPage }
                        onChange={ (val) => setAttributes({ postsPerPage: val }) }
                        min={1}
                        max={20}
                    />
                    <SelectControl
                        label={ __('Taxonomy') }
                        value={ taxonomy }
                        options={ taxonomyOptions }
                        onChange={ (val) => setAttributes({ taxonomy: val, term: '' }) }
                    />
                    <TextControl
                        label={ __('Term (slug)') }
                        help={ __('Enter the term slug to filter by') }
                        value={ term }
                        onChange={ (val) => setAttributes({ term: val }) }
                    />
                    <TextControl
                        label={ __('Meta key') }
                        value={ metaKey }
                        onChange={ (val) => setAttributes({ metaKey: val }) }
                    />
                    <TextControl
                        label={ __('Meta value') }
                        value={ metaValue }
                        onChange={ (val) => setAttributes({ metaValue: val }) }
                    />
                    <SelectControl
                        label={ __('Order by') }
                        value={ orderby }
                        options={ [
                            { label: 'Date', value: 'date' },
                            { label: 'Title', value: 'title' },
                            { label: 'Meta value', value: 'meta_value' }
                        ] }
                        onChange={ (val) => setAttributes({ orderby: val }) }
                    />
                    <SelectControl
                        label={ __('Order') }
                        value={ order }
                        options={ [
                            { label: 'Descending', value: 'desc' },
                            { label: 'Ascending', value: 'asc' }
                        ] }
                        onChange={ (val) => setAttributes({ order: val }) }
                    />
                </PanelBody>
            </InspectorControls>

            <div className="eql-editor-placeholder">
                <p>{ __('Extended Query Loop — preview will appear on the front-end.') }</p>
                <p><strong>{ postsPerPage }</strong> posts · { taxonomy ? taxonomy + (term ? ` · ${term}` : '') : 'No taxonomy filter' }</p>
            </div>
        </Fragment>
    );
}