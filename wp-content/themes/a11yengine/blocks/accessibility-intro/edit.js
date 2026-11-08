import { useState } from '@wordpress/element';
import {
	useBlockProps,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import { Button, TextControl, TextareaControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

export default function Edit( { attributes, setAttributes } ) {
	const {
		imageId,
		imageUrl,
		imageAlt,
		headline,
		lead,
		body,
		buttonText,
		buttonUrl,
	} = attributes;
	const [ isEditing, setIsEditing ] = useState( true );

	return (
		<div
			{ ...useBlockProps( { className: 'a11y-beta-editor' } ) }
		>
			<EditPreviewToolbar
				isEditing={ isEditing }
				onToggle={ () => setIsEditing( ! isEditing ) }
			/>
			{ isEditing ? (
				<>
					<MediaUploadCheck>
						<MediaUpload
							allowedTypes={ [ 'image' ] }
							value={ imageId }
							onSelect={ ( media ) =>
								setAttributes( {
									imageId: media.id,
									imageUrl: media.url,
									imageAlt: media.alt || '',
								} )
							}
							render={ ( { open } ) => (
								<Button variant="secondary" onClick={ open }>
									{ imageUrl
										? __( 'Replace photo', 'a11yengine' )
										: __( 'Choose photo', 'a11yengine' ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
					<TextControl
						label={ __( 'Image description', 'a11yengine' ) }
						help={ __(
							'Describe meaningful image content; leave blank if the image is decorative.',
							'a11yengine'
						) }
						value={ imageAlt }
						onChange={ ( value ) =>
							setAttributes( { imageAlt: value } )
						}
					/>
					<TextControl
						label={ __( 'Heading', 'a11yengine' ) }
						value={ headline }
						onChange={ ( value ) =>
							setAttributes( { headline: value } )
						}
					/>
					<TextareaControl
						label={ __( 'Lead paragraph', 'a11yengine' ) }
						value={ lead }
						onChange={ ( value ) =>
							setAttributes( { lead: value } )
						}
					/>
					<TextareaControl
						label={ __( 'Supporting paragraph', 'a11yengine' ) }
						value={ body }
						onChange={ ( value ) =>
							setAttributes( { body: value } )
						}
					/>
					<TextControl
						label={ __( 'Button text', 'a11yengine' ) }
						value={ buttonText }
						onChange={ ( value ) =>
							setAttributes( { buttonText: value } )
						}
					/>
					<TextControl
						label={ __( 'Button URL', 'a11yengine' ) }
						value={ buttonUrl }
						onChange={ ( value ) =>
							setAttributes( { buttonUrl: value } )
						}
					/>
				</>
			) : (
				<section className="a11y-beta-intro">
					{ imageUrl && (
						<img
							className="a11y-beta-intro__photo"
							src={ imageUrl }
							alt={ imageAlt }
						/>
					) }
					<div className="a11y-beta-intro__content">
						<h2>{ headline }</h2>
						<div className="a11y-beta-intro__copy">
							<p>{ lead }</p>
							<p>{ body }</p>
							<span className="a11y-beta-button">
								{ buttonText }
							</span>
						</div>
					</div>
				</section>
			) }
		</div>
	);
}
