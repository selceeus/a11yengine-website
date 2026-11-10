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
	const { imageId, imageUrl, imageAlt, eyebrow, headline, description } =
		attributes;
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
										? __( 'Replace image', 'a11yengine' )
										: __( 'Choose image', 'a11yengine' ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
					{ imageUrl && (
						<>
							<Button
								variant="tertiary"
								onClick={ () =>
									setAttributes( {
										imageId: 0,
										imageUrl: '',
										imageAlt: '',
									} )
								}
							>
								{ __( 'Remove image', 'a11yengine' ) }
							</Button>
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
						</>
					) }
					<TextControl
						label={ __( 'Headline', 'a11yengine' ) }
						value={ headline }
						onChange={ ( value ) =>
							setAttributes( { headline: value } )
						}
					/>
					<TextareaControl
						label={ __( 'Supporting text', 'a11yengine' ) }
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
					<TextControl
						label={ __( 'Availability note', 'a11yengine' ) }
						value={ eyebrow }
						onChange={ ( value ) =>
							setAttributes( { eyebrow: value } )
						}
					/>
				</>
			) : (
				<section className="a11y-beta-hero">
					<div className="a11y-beta-hero__inner">
						<div className="a11y-beta-hero__copy">
							<h1>{ headline }</h1>
							<p>{ description }</p>
							<p className="a11y-beta-hero__eyebrow">{ eyebrow }</p>
						</div>
						{ imageUrl ? (
							<div className="a11y-beta-hero__art">
								<img
									className="a11y-beta-hero__image"
									src={ imageUrl }
									alt={ imageAlt }
								/>
							</div>
						) : (
							<div className="a11y-beta-hero__art" aria-hidden="true">
								<span className="a11y-beta-gear a11y-beta-gear--one" />
								<span className="a11y-beta-gear a11y-beta-gear--two" />
							</div>
						) }
					</div>
				</section>
			) }
		</div>
	);
}
