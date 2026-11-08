import { useState } from '@wordpress/element';
import {
	MediaUpload,
	MediaUploadCheck,
	useBlockProps,
} from '@wordpress/block-editor';
import { Button, TextControl, TextareaControl } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import EditPreviewToolbar from '../shared/EditPreviewToolbar';

/* eslint-disable jsx-a11y/no-redundant-roles -- Safari can drop list semantics when lists use grid or flex. */

export default function Edit( { attributes, setAttributes } ) {
	const { headline, description, items } = attributes;
	const [ isEditing, setIsEditing ] = useState( true );
	const updateItem = ( index, updates ) => {
		const nextItems = items.map( ( item, itemIndex ) =>
			itemIndex === index ? { ...item, ...updates } : item
		);
		setAttributes( { items: nextItems } );
	};

	return (
		<div { ...useBlockProps( { className: 'a11y-beta-editor' } ) }>
			<EditPreviewToolbar
				isEditing={ isEditing }
				onToggle={ () => setIsEditing( ! isEditing ) }
			/>
			{ isEditing ? (
				<>
					<TextControl
						label={ __( 'Section heading', 'a11yengine' ) }
						value={ headline }
						onChange={ ( value ) =>
							setAttributes( { headline: value } )
						}
					/>
					<TextareaControl
						label={ __( 'Introduction', 'a11yengine' ) }
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
					{ items.map( ( item, index ) => (
						<div
							className="a11y-beta-editor__item"
							key={ `feature-${ index }` }
						>
							<MediaUploadCheck>
								<MediaUpload
									allowedTypes={ [ 'image' ] }
									value={ item.imageId || 0 }
									onSelect={ ( media ) =>
										updateItem( index, {
											imageId: media.id,
											imageUrl: media.url,
											imageAlt: media.alt || '',
										} )
									}
									render={ ( { open } ) => (
										<Button
											variant="secondary"
											onClick={ open }
										>
											{ item.imageUrl
												? sprintf(
														/* translators: %d is the feature number. */
														__(
															'Replace feature %d icon or image',
															'a11yengine'
														),
														index + 1
												  )
												: sprintf(
														/* translators: %d is the feature number. */
														__(
															'Choose feature %d icon or image',
															'a11yengine'
														),
														index + 1
												  ) }
										</Button>
									) }
								/>
							</MediaUploadCheck>
							{ item.imageUrl && (
								<>
									<TextControl
										label={ sprintf(
											/* translators: %d is the feature number. */
											__(
												'Feature %d image description',
												'a11yengine'
											),
											index + 1
										) }
										help={ __(
											'Describe meaningful image content; leave blank if the image is decorative.',
											'a11yengine'
										) }
										value={ item.imageAlt || '' }
										onChange={ ( value ) =>
											updateItem( index, {
												imageAlt: value,
											} )
										}
									/>
									<Button
										variant="tertiary"
										isDestructive
										onClick={ () =>
											updateItem( index, {
												imageId: 0,
												imageUrl: '',
												imageAlt: '',
											} )
										}
									>
										{ sprintf(
											/* translators: %d is the feature number. */
											__(
												'Remove feature %d icon or image',
												'a11yengine'
											),
											index + 1
										) }
									</Button>
								</>
							) }
							<TextControl
								label={ sprintf(
									/* translators: %d is the feature number. */
									__( 'Feature %d heading', 'a11yengine' ),
									index + 1
								) }
								value={ item.title }
								onChange={ ( value ) =>
									updateItem( index, { title: value } )
								}
							/>
							<TextareaControl
								label={ sprintf(
									/* translators: %d is the feature number. */
									__(
										'Feature %d description',
										'a11yengine'
									),
									index + 1
								) }
								value={ item.description }
								onChange={ ( value ) =>
									updateItem( index, {
										description: value,
									} )
								}
							/>
							<Button
								variant="secondary"
								isDestructive
								onClick={ () =>
									setAttributes( {
										items: items.filter(
											( _, itemIndex ) =>
												itemIndex !== index
										),
									} )
								}
							>
								{ sprintf(
									/* translators: %d is the feature number. */
									__( 'Remove feature %d', 'a11yengine' ),
									index + 1
								) }
							</Button>
						</div>
					) ) }
					<Button
						variant="primary"
						onClick={ () =>
							setAttributes( {
								items: [
									...items,
									{
										title: '',
										description: '',
										imageId: 0,
										imageUrl: '',
										imageAlt: '',
									},
								],
							} )
						}
					>
						{ __( 'Add feature', 'a11yengine' ) }
					</Button>
				</>
			) : (
				<section className="a11y-beta-features">
					<header className="a11y-beta-features__intro">
						<h2>{ headline }</h2>
						<p>{ description }</p>
					</header>
					<ul className="a11y-beta-features__grid" role="list">
						{ items.map( ( item, index ) => (
							<li
								className="a11y-beta-feature"
								key={ `feature-${ index }` }
							>
								{ item.imageUrl ? (
									<img
										className="a11y-beta-feature__icon"
										src={ item.imageUrl }
										alt={ item.imageAlt || '' }
									/>
								) : (
									<span
										className="a11y-beta-feature__icon"
										aria-hidden="true"
									/>
								) }
								<h3>{ item.title }</h3>
								<p>{ item.description }</p>
							</li>
						) ) }
					</ul>
				</section>
			) }
		</div>
	);
}
